import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { Colors } from "../../constants/colors";

type Props = {
  title: string;
  onPress: () => void;
};

export default function PrimaryButton({ title, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    width: "100%",
    marginTop: 16,
  },

  text: {
    color: "#FFF",
    fontSize: 17,
    fontWeight: "600",
  },
});