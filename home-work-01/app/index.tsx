import { Link } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { styles } from "../styles";

export default function Home() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.center}>
      <View style={styles.card}>
        <View style={styles.avatar}><Text style={styles.initials}>ОК</Text></View>
        <Text accessibilityRole="header" style={styles.title}>Олексій Коваль</Text>
        <Text style={styles.body}>Навчаюся створювати мобільні застосунки. Тут можна дізнатися більше про мене та улюблені місця Львова.</Text>
        <Link href="/city" asChild><Pressable style={styles.button}><Text style={styles.buttonText}>Моє місто</Text></Pressable></Link>
        <Link href="/about" asChild><Pressable style={styles.button}><Text style={styles.buttonText}>Про мене</Text></Pressable></Link>
      </View>
    </ScrollView>
  );
}
