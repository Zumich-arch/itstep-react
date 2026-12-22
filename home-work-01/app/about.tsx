import { ScrollView, Text, View } from "react-native";
import { styles } from "../styles";

const interests = ["💻 TypeScript", "📱 React Native", "📷 Фотографія", "🚲 Велопрогулянки"];

export default function About() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View accessibilityLabel="Аватар Олексія" style={styles.avatar}><Text style={styles.initials}>ОК</Text></View>
      <Text accessibilityRole="header" style={styles.title}>Олексій Коваль</Text>
      <Text style={styles.body}>Я вчуся програмувати і люблю фотографувати місто. У вихідні катаюся на велосипеді. Обрав React Native, щоб розробляти застосунки для Android та iOS зі спільною кодовою базою.</Text>
      <Text accessibilityRole="header" style={styles.subtitle}>Навички та інтереси</Text>
      {interests.map((interest) => (
        <View key={interest} style={styles.tile}><Text style={styles.section}>{interest}</Text></View>
      ))}
    </ScrollView>
  );
}
