import { View, Text, StyleSheet } from "react-native";
import { Colors } from "../../constants/colors";

type Props = {
  icon: string;
  title: string;
  value: string;
  subtitle?: string;
};

export default function InfoCard({
  icon,
  title,
  value,
  subtitle,
}: Props) {
  return (
    <View style={styles.card}>

      <Text style={styles.icon}>
        {icon}
      </Text>

      <Text style={styles.title}>
        {title}
      </Text>

      <Text style={styles.value}>
        {value}
      </Text>

      {subtitle ? (
        <Text style={styles.subtitle}>
          {subtitle}
        </Text>
      ) : null}

    </View>
  );
}

const styles = StyleSheet.create({

  card:{
    backgroundColor:"#fff",
    borderRadius:18,
    padding:20,
    marginBottom:18,
    elevation:4,
  },

  icon:{
    fontSize:28,
  },

  title:{
    marginTop:8,
    fontSize:17,
    fontWeight:"600",
    color:Colors.text,
  },

  value:{
    marginTop:10,
    fontSize:28,
    fontWeight:"700",
    color:Colors.primary,
  },

  subtitle:{
    marginTop:6,
    color:Colors.subtitle,
  }

});