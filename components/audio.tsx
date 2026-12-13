import ar from "../lib/ar.json";
import english from "../lib/en.json";
import {
  useEffect,
  useState,
  useRef,
  useImperativeHandle,
  type Ref,
} from "react";
import { Mic, Square } from "lucide-react";
import { translate } from "../lib/i18n";
export type RecordingControl = {
  finish: () => Promise<boolean>;
  active: () => boolean;
};
export function Recorder({
  ref,
  hasClip,
  en,
  save,
}: {
  ref: Ref<RecordingControl>;
  hasClip: boolean;
  en: boolean;
  save: (url: string) => void;
}) {
  const t = translate(en);
  const [mode, set] = useState("ready");
  const rec = useRef<MediaRecorder | null>(null),
    live = useRef(false);
  const waiting = useRef(false),
    pending = useRef<Promise<boolean> | null>(null);
  function finish() {
    if (rec.current?.state === "recording") {
      set("saving");
      rec.current.stop();
    }
    return pending.current || Promise.resolve(true);
  }
  useImperativeHandle(ref, () => ({ finish, active: () => !!pending.current }));
  useEffect(() => {
    live.current = true;
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder)
      queueMicrotask(() => set("error"));
    return () => {
      live.current = false;
      rec.current?.stream.getTracks().forEach((track) => track.stop());
    };
  }, []);
  async function toggle() {
    if (waiting.current) return;
    if (pending.current) {
      await finish();
      return;
    }
    if (hasClip && !confirm(t(ar.replace_clip, english.replace_clip))) return;
    waiting.current = true;
    set("wait");
    let stream: MediaStream | undefined;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!live.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      const r = new MediaRecorder(stream);
      rec.current = r;
      const chunks: Blob[] = [];
      r.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      let complete: (ok: boolean) => void;
      const done = new Promise<boolean>((resolve) => {
        complete = resolve;
      });
      r.onstop = () => {
        pending.current = null;
        r.stream.getTracks().forEach((track) => track.stop());
        if (live.current) {
          if (chunks.length)
            save(URL.createObjectURL(new Blob(chunks, { type: r.mimeType })));
          set(chunks.length ? "ready" : "error");
          complete(!!chunks.length);
        } else {
          complete(false);
        }
      };
      r.start(250);
      pending.current = done;
      set("record");
    } catch {
      stream?.getTracks().forEach((track) => track.stop());
      set("error");
    } finally {
      waiting.current = false;
    }
  }
  return (
    <div className="center flex-wrap">
      {mode === "error" ? (
        <p role="status">
          {t(
            ar.recording_unavailable_use_text_or_check_micro,
            english.recording_unavailable_use_text_or_check_micro,
          )}
        </p>
      ) : (
        <button
          className="accent"
          onClick={toggle}
          disabled={mode === "wait" || mode === "saving"}
        >
          {mode === "saving" ? (
            t(ar.saving_clip, english.saving_clip)
          ) : mode === "record" ? (
            <>
              <Square />
              {t(ar.stop_keep, english.stop_keep)}
            </>
          ) : (
            <>
              <Mic />
              {t(ar.record_locally, english.record_locally)}
            </>
          )}
        </button>
      )}
      <small>{t(ar.audio_retention, english.audio_retention)}</small>
    </div>
  );
}
