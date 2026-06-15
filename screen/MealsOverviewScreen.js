import { FlatList } from "react-native";
import { MEALS } from "../data/dummy-data";
import { View, Text, StyleSheet } from "react-native";
import MealItem from "../components/MealItem";

function MealsOverviewScreen({route}) {
  const { categoryId } = route.params;

  const displayedMeals = MEALS.filter((mealItem) => {
    return mealItem.categoryIds.indexOf(categoryId) >= 0;
  });

   function renderMealItem(itemData) {
  return (
    <MealItem
      id={itemData.item.id}
      title={itemData.item.title}
      imageUrl={itemData.item.imageUrl}
      duration={itemData.item.duration}
      complexity={itemData.item.complexity}
      affordability={itemData.item.affordability}
    />
  );
}

  return (
    <View style={styles.container}>
      <FlatList
        data={displayedMeals}
        renderItem={renderMealItem}
      />
    </View>
  );
}
export default MealsOverviewScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 32,
  },
});
