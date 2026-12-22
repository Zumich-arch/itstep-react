import { useState } from "react";
import { Button, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { colors, styles } from "../styles";

export default function Profile() {
  const [message, setMessage] = useState("");

  function announce(text: string) {
    console.log(text);
    setMessage(text);
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.center}>
      <View style={styles.card}>
        <View style={styles.avatar}><Text style={styles.initials}>ОК</Text></View>
        <Text accessibilityRole="header" style={styles.title}>Олексій Коваль</Text>
        <Text style={styles.subtitle}>Початківець у React Native</Text>
        <View style={styles.tile}>
          <Text style={styles.section}>Про мене</Text>
          <Text style={styles.body}>Живу у Львові, люблю фотографувати місто і вчуся створювати мобільні застосунки.</Text>
        </View>
        <Button title="Привітатися" color={colors.accent} onPress={() => announce("Привіт! Я Олексій.")} />
        <TouchableOpacity accessibilityRole="button" style={styles.button} onPress={() => announce("Моя мета — створити власний застосунок.")}>
          <Text style={styles.buttonText}>Моя мета</Text>
        </TouchableOpacity>
        {message !== "" && <Text accessibilityLiveRegion="polite" style={styles.body}>{message}</Text>}
      </View>
    </ScrollView>
  );
}
