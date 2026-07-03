import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";

import { Colors } from "../constants/colors";
import PrimaryButton from "../components/Button/PrimaryButton";
import NumberInput from "../components/Input/NumberInput";
import Card from "../components/Card/Card";
import ResultCard from "../components/Card/ResultCard";
import InfoCard from "../components/Card/InfoCard";

import { calculate } from "../services/calculator";

export default function HomeScreen() {

  const [kgDoce, setKgDoce] = useState("1");
  const [brix, setBrix] = useState("70");
  const [st, setSt] = useState("11.8");
  const [proporcao, setProporcao] = useState("5");
  const [resultado, setResultado] = useState<any>(null);

  function calcular() {

    const r = calculate({

      desiredKg: Number(kgDoce),

      brix: Number(brix),

      solids: Number(st),

      proportion: Number(proporcao),

    });

    setResultado(r);

  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >

      <Text style={styles.logo}>🥛</Text>

      <Text style={styles.title}>DoceCalc</Text>

      <Text style={styles.subtitle}>
        Calculadora de rendimento para doce de leite
      </Text>

      <Card>

        <NumberInput
          label="Quantidade de doce (kg)"
          value={kgDoce}
          onChangeText={setKgDoce}
        />

        <NumberInput
          label="°Brix Final"
          value={brix}
          onChangeText={setBrix}
        />

        <NumberInput
          label="% Sólidos Totais do Leite"
          value={st}
          onChangeText={setSt}
        />

        <NumberInput
          label="Proporção Leite:Açúcar"
          value={proporcao}
          onChangeText={setProporcao}
        />

        <PrimaryButton
          title="CALCULAR"
          onPress={calcular}
        />
        {resultado && (
          <>
            <InfoCard
              icon="🥛"
              title="Leite Necessário"
              value={`${resultado.milkKg.toFixed(2)} kg`}
              subtitle={`≈ ${resultado.milkLiters.toFixed(2)} litros`}
            />

            <InfoCard
              icon="🍚"
              title="Açúcar"
              value={`${resultado.sugarKg.toFixed(2)} kg`}
            />

            <InfoCard
              icon="💧"
              title="Água Evaporada"
              value={`${resultado.evaporatedWater.toFixed(2)} kg`}
            />
          </>
        )}
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
    alignItems: "center",
  },

  logo: {
    fontSize: 64,
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    color: Colors.primary,
    marginTop: 10,
  },

  subtitle: {
    fontSize: 16,
    color: Colors.subtitle,
    textAlign: "center",
    marginTop: 6,
    marginBottom: 10,
  },
});