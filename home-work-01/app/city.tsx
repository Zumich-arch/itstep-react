import { FlatList, Text, View } from "react-native";
import { styles } from "../styles";

const places = [
  { icon: "🏛️", name: "Площа Ринок", description: "Історичний центр Львова, де навколо Ратуші розташовані старовинні кам’яниці." },
  { icon: "🎭", name: "Львівська опера", description: "Театр на проспекті Свободи, де ставлять опери й балети." },
  { icon: "🌳", name: "Стрийський парк", description: "Великий міський парк зі ставком і алеями для прогулянок." },
  { icon: "🌄", name: "Високий Замок", description: "Пагорб із оглядовим майданчиком, звідки видно дахи старого міста." },
];

export default function City() {
  return (
    <FlatList style={styles.screen} contentContainerStyle={styles.content} data={places}
      keyExtractor={(item) => item.name}
      ListHeaderComponent={<Text accessibilityRole="header" style={styles.title}>Львів</Text>}
      renderItem={({ item }) => (
        <View style={styles.tile}>
          <Text style={styles.section}>{item.icon} {item.name}</Text>
          <Text style={styles.body}>{item.description}</Text>
        </View>
      )}
    />
  );
}
