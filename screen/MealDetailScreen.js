import { View, Text, Image, StyleSheet, ScrollView } from "react-native";
import { MEALS } from "../data/dummy-data";

function MealDetailScreen({ route }) {
  const mealId = route.params.mealId;

  const selectedMeal = MEALS.find(
    (meal) => meal.id === mealId
  );

  return (
    <ScrollView>
      <Image
        source={{ uri: selectedMeal.imageUrl }}
        style={styles.image}
      />

      <Text style={styles.title}>
        {selectedMeal.title}
      </Text>

      <View style={styles.details}>
        <Text style={styles.Detitle}>{selectedMeal.duration}m</Text>
        <Text style={styles.Detitle}>{selectedMeal.complexity.toUpperCase()}</Text>
        <Text style={styles.Detitle}>{selectedMeal.affordability.toUpperCase()}</Text>
      </View>

      <Text style={styles.subtitle}>Ingredients</Text>

      {selectedMeal.ingredients.map((ingredient) => (
        <Text key={ingredient} style={styles.listItem}>
          {ingredient}
        </Text>
      ))}

      <Text style={styles.subtitle}>Steps</Text>

      {selectedMeal.steps.map((step) => (
        <Text key={step} style={styles.listItem}>
          {step}
        </Text>
      ))}
    </ScrollView>
  );
}

export default MealDetailScreen;

const styles = StyleSheet.create({
  image: {
    width: "100%",
    height: 300,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 12,
    color: "#f5f5f5",
    letterSpacing: 0.5,
  },

  details: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: "#fff",
    paddingVertical: 12,
    borderRadius: 15,

    // shadow (iOS)
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },

    // Android shadow
    elevation: 4,
  },

  Detitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#444",
    textTransform: "uppercase",
  },

  subtitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginHorizontal: 15,
    marginTop: 10,
    marginBottom: 8,
    color: "#d81b1b",
  },

  listItem: {
    marginHorizontal: 15,
    marginVertical: 6,
    padding: 12,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    fontWeight:"500",
    fontSize: 16,
    color: "#333",
  },
});