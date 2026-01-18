import React, { useCallback, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  BackHandler,
  Platform,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useAuth } from "../state/auth/AuthContext";

export default function ProfilePhotoScreen() {
  const insets = useSafeAreaInsets();

  const cameraRef = useRef(null);
  const [permission, requestPermission] = useCameraPermissions();

  const [photoUri, setPhotoUri] = useState(null);
  const [facing, setFacing] = useState("back"); // ✅ "back" | "front"

  const { setProfilePhoto } = useAuth();

  // Android back: se já tirou foto, volta pro preview
  useFocusEffect(
    useCallback(() => {
      if (Platform.OS !== "android") return;

      const onBack = () => {
        if (photoUri) {
          setPhotoUri(null);
          return true;
        }
        return false;
      };

      const sub = BackHandler.addEventListener("hardwareBackPress", onBack);
      return () => sub.remove();
    }, [photoUri])
  );

  if (!permission) {
    return (
      <View style={center}>
        <ActivityIndicator />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={[center, { gap: 12, padding: 20 }]}>
        <Text style={{ color: "#fff", textAlign: "center" }}>
          Precisamos da permissão de câmera para tirar sua foto de perfil.
        </Text>

        <TouchableOpacity onPress={requestPermission} style={btnPrimary}>
          <Text style={btnPrimaryText}>Permitir câmera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePhoto = async () => {
    if (!cameraRef.current?.takePictureAsync) return;

    const result = await cameraRef.current.takePictureAsync({
      quality: 0.9,
      skipProcessing: true,
    });

    setPhotoUri(result?.uri ?? null);
  };

  const save = async () => {
    if (!photoUri) return;
    await setProfilePhoto(photoUri);
    alert("Foto de perfil atualizada!");
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      {!photoUri ? (
        <>
          <CameraView
            ref={cameraRef}
            style={{ flex: 1 }}
            facing={facing} // ✅ string
          />

          <View style={[bottomBar, { paddingBottom: 16 + insets.bottom }]}>
            <TouchableOpacity
              onPress={() => setFacing((p) => (p === "back" ? "front" : "back"))}
              style={btnGhost}
            >
              <Text style={btnGhostText}>Virar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={takePhoto} style={btnCapture} />

            <View style={{ width: 64 }} />
          </View>
        </>
      ) : (
        <>
          <Image source={{ uri: photoUri }} style={{ flex: 1 }} resizeMode="contain" />

          <View style={[bottomBar, { paddingBottom: 16 + insets.bottom }]}>
            <TouchableOpacity onPress={() => setPhotoUri(null)} style={btnGhost}>
              <Text style={btnGhostText}>Refazer</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={save} style={btnPrimary}>
              <Text style={btnPrimaryText}>Salvar</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const center = {
  flex: 1,
  backgroundColor: "#0b162f",
  alignItems: "center",
  justifyContent: "center",
};

const bottomBar = {
  position: "absolute",
  left: 0,
  right: 0,
  bottom: 0,
  paddingTop: 16,
  paddingHorizontal: 16,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  backgroundColor: "rgba(0,0,0,0.35)",
};

const btnCapture = {
  width: 72,
  height: 72,
  borderRadius: 36,
  borderWidth: 6,
  borderColor: "rgba(255,255,255,0.9)",
  backgroundColor: "rgba(255,255,255,0.15)",
};

const btnPrimary = {
  paddingVertical: 10,
  paddingHorizontal: 14,
  borderRadius: 12,
  backgroundColor: "#008AC5",
};

const btnPrimaryText = { color: "#fff", fontWeight: "900" };

const btnGhost = {
  paddingVertical: 10,
  paddingHorizontal: 12,
  borderRadius: 12,
  borderWidth: 1,
  borderColor: "rgba(255,255,255,0.25)",
};

const btnGhostText = { color: "#fff", fontWeight: "900" };
