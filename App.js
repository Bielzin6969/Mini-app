import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import Home from "./screens/Home";
import Create from "./screens/Create";
import Edit from "./screens/Edit";

const Stack = createStackNavigator();

export default function App() {
  const [notes, setNotes] = useState([]);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{
        headerStyle: { backgroundColor: "#6C63FF" },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "bold" }
      }}>
        <Stack.Screen name="Home">
          {(props) => <Home {...props} notes={notes} setNotes={setNotes} />}
        </Stack.Screen>

        <Stack.Screen name="Create">
          {(props) => <Create {...props} notes={notes} setNotes={setNotes} />}
        </Stack.Screen>

        <Stack.Screen name="Edit">
          {(props) => <Edit {...props} notes={notes} setNotes={setNotes} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}