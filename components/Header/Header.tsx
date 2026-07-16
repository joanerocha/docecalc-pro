import { View, Text, StyleSheet, Image } from "react-native";
import { Colors } from "../../constants/colors";

export default function Header() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>
        DoceCalc
      </Text>

      <Text style={styles.subtitle}>
        Calculadora de Rendimento{"\n"}
        para Doce de Leite
      </Text>

      <Text style={styles.footer}>
        Desenvolvido pelo SmartMilk Lab
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    alignItems:"center",
    marginBottom:30,
  },

  logo:{
    width:180,
    height:180,
    marginBottom:15,
  },

  title:{
    fontSize:34,
    fontWeight:"bold",
    color:Colors.primary,
  },

  subtitle:{
    marginTop:8,
    textAlign:"center",
    fontSize:17,
    color:Colors.text,
  },

  footer:{
    marginTop:12,
    fontSize:13,
    color:"#888",
  }

});