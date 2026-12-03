"use client";
import { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import { toast } from "sonner";

export default function useCameraProctoring(videoRef, onTerminate) {
  const warningCount = useRef(0);
  const terminated = useRef(false);
  const [modelsLoaded, setModelsLoaded] = useState(false);

  // ✅ Load Face-API models safely
  useEffect(() => {
    const loadModels = async () => {
      try {
        await faceapi.nets.tinyFaceDetector.loadFromUri("/models");
        await faceapi.nets.faceLandmark68Net.loadFromUri("/models");
        console.log("✅ Face-API models loaded");
        setModelsLoaded(true);
      } catch (err) {
        console.error("❌ Face-API model load failed", err);
      }
    };

    loadModels();
  }, []);

  // ✅ Run camera proctoring
  useEffect(() => {
    if (!videoRef.current || !modelsLoaded) return;

    const interval = setInterval(async () => {
      try {
        // ❌ Prevent execution if interview already terminated
        if (terminated.current) return;

        const video = videoRef.current;

        // ❌ Video not ready yet
        if (!video || video.readyState !== 4) return;

        const detections = await faceapi.detectAllFaces(
          video,
          new faceapi.TinyFaceDetectorOptions()
        );

        console.log("👁️ Faces detected:", detections.length);

        // ❌ No face detected
        if (detections.length === 0) {
          warningCount.current += 1;
          toast.warning("⚠️ Face not detected. Stay in front of the camera.");

          if (warningCount.current >= 3) {
            terminated.current = true;
            onTerminate("Face not detected multiple times");
          }
        }

        // ❌ Multiple faces detected
        if (detections.length > 1) {
          terminated.current = true;
          onTerminate("Multiple people detected");
        }
      } catch (err) {
        console.error("❌ Camera proctoring error", err);
      }
    }, 3000); // every 3 seconds

    return () => clearInterval(interval);
  }, [modelsLoaded, videoRef, onTerminate]);
}
