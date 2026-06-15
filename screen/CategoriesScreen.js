import { FlatList, View, Text, StyleSheet } from "react-native";
import { CATEGORIES } from "../data/dummy-data";
import CategoryGridTile from "../components/CategoryGridTile";

function CategoriesScreen({ navigation }) {

//this function is used to render each item in the FlatList. It takes an itemData object as a parameter, which contains information about the current item being rendered. The function defines a pressHandler function that navigates to the "MealsOverview" screen when the category tile is pressed. It then returns a CategoryGridTile component with the title, color, and onPress handler passed as props.
  function renderCategoryItem(itemData) {

    function pressHandler() {
  navigation.navigate("MealsOverview", {
    categoryId: itemData.item.id,
    categoryTitle: itemData.item.title,
  });
}

    return (
      <CategoryGridTile
        title={itemData.item.title}
        color={itemData.item.color}
        onPress={pressHandler}
      />
    );
  }

  return (
    <FlatList
      data={CATEGORIES}
      keyExtractor={(item) => item.id}
      renderItem={renderCategoryItem}
      numColumns={2}
    />
  );
}
export default CategoriesScreen;
