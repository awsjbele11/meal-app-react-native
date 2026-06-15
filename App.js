import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import CategoriesScreen from "./screen/CategoriesScreen";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MealsOverviewScreen from "./screen/MealsOverviewScreen";
import MealDetailScreen from "./screen/MealDetailScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <>
      <StatusBar style="light" />

      <NavigationContainer>
        <Stack.Navigator
            screenOptions={{
              contentStyle: {
                backgroundColor: "#2c2b2a",
              },
              headerStyle: {
                backgroundColor: "#000000e6", 
              },
              headerTintColor: "white", 
              headerTitleAlign: "center", 
            }}
          >
          <Stack.Screen  name="All Categories" component={CategoriesScreen}  />
          <Stack.Screen
            name="MealsOverview"
            component={MealsOverviewScreen}
            options={({ route }) => ({
              title: route.params.categoryTitle,
              
            })}
          />
          <Stack.Screen name="MealDetail" component={MealDetailScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
