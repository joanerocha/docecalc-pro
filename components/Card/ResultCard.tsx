import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Colors } from "../../constants/colors";

type Props = {
  leiteKg: number;
  leiteLitros: number;
  acucarKg: number;
  aguaKg: number;
};

export default function ResultCard({
  leiteKg,
  leiteLitros,
  acucarKg,
  aguaKg,
}: Props) {
  return (
    <View style={styles.card}>

      <Text style={styles.title}>Resultado</Text>

      <View style={styles.item}>
        <Text style={styles.label}>🥛 Leite</Text>
        <Text style={styles.value}>
          {leiteKg.toFixed(2)} kg
        </Text>
        <Text style={styles.sub}>
          ≈ {leiteLitros.toFixed(2)} litros
        </Text>
      </View>

      <View style={styles.item}>
        <Text style={styles.label}>🍚 Açúcar</Text>
        <Text style={styles.value}>
          {acucarKg.toFixed(2)} kg
        </Text>
      </View>

      <View style={styles.item}>
        <Text style={styles.label}>💧 Água Evaporada</Text>
        <Text style={styles.value}>
          {aguaKg.toFixed(2)} kg
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  card:{
    width:"100%",
    backgroundColor:"#fff",
    marginTop:25,
    borderRadius:18,
    padding:20,
    elevation:5,
  },

  title:{
    fontSize:22,
    fontWeight:"700",
    color:Colors.primary,
    marginBottom:20,
  },

  item:{
    marginBottom:20,
  },

  label:{
    fontSize:18,
    fontWeight:"600",
    color:Colors.text,
  },

  value:{
    fontSize:28,
    fontWeight:"700",
    color:Colors.secondary,
    marginTop:6,
  },

  sub:{
    color:Colors.subtitle,
    marginTop:4,
  }

});