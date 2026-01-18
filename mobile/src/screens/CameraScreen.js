import React, { useEffect, useRef, useState, useCallback } from "react";
import { View, Text, TouchableOpacity, Image, ActivityIndicator, BackHandler, Platform } from "react-native";
import { Camera, useCameraPermissions } from "expo-camera";
import { useFocusEffect } from "@react-navigation/native";

export default function CameraScreen() {
  const cameraRef = useRef(null);
  const [permission, requestPermission] = useCameraPermissions();

  const [photoUri, setPhotoUri] = useState(null);
  const [facing, setFacing] = useState("back");

  // Android: back button — se já tem foto, volta para a câmera (não sai da tela)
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
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0b162f" }}>
        <ActivityIndicator />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={{ flex: 1, padding: 20, justifyContent: "center", alignItems: "center", gap: 12, backgroundColor: "#0b162f" }}>
        <Text style={{ color: "#fff", textAlign: "center" }}>
          Precisamos da permissão de câmera para continuar.
        </Text>
        <TouchableOpacity onPress={requestPermission} style={btnPrimary}>
          <Text style={btnPrimaryText}>Permitir câmera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePhoto = async () => {
    if (!cameraRef.current) return;
    const result = await cameraRef.current.takePictureAsync({ quality: 0.85 });
    setPhotoUri(result?.uri ?? null);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      {!photoUri ? (
        <>
          <Camera ref={cameraRef} style={{ flex: 1 }} facing={facing} />
          <View style={bottomBar}>
            <TouchableOpacity onPress={() => setFacing((p) => (p === "back" ? "front" : "back"))} style={btnGhost}>
              <Text style={btnGhostText}>Virar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={takePhoto} style={btnCapture} />

            <View style={{ width: 64 }} />
          </View>
        </>
      ) : (
        <>
          <Image source={{ uri: photoUri }} style={{ flex: 1 }} resizeMode="contain" />
          <View style={bottomBar}>
            <TouchableOpacity onPress={() => setPhotoUri(null)} style={btnGhost}>
              <Text style={btnGhostText}>Refazer</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => alert("Aqui você pode salvar/enviar a foto.")}
              style={btnPrimary}
            >
              <Text style={btnPrimaryText}>Usar foto</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const bottomBar = {
  position: "absolute",
  left: 0,
  right: 0,
  bottom: 0,
  padding: 16,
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
