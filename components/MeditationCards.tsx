import { StyleSheet, ImageBackground, View, Text , Dimensions} from "react-native";
import React from "react";
import { s, vs } from "react-native-size-matters";
import { VideoIcon } from "../assets/sendIcon";


const PhoneWidth = Dimensions.get("window").width
const cardWidth = (PhoneWidth - s(16) * 3) /2

interface MeditationCardProps {
  imageURL:string,
  title:string,
  date:string,
}

const MeditationCard : React.FC<MeditationCardProps> = ({imageURL , title , date}) => {
  return (
    <ImageBackground
      source={{
        uri: imageURL,
      }}
      style={styles.imageContainer}
      imageStyle={styles.image}
    >
      <View style={styles.overlay} />
      <View style={styles.liveBadge}>
        <Text>Live</Text>
      </View>
      <View style={styles.CardContent}>
        <Text style={styles.title}>Meditations</Text>
        <View style={{flexDirection:"row" , alignItems:"center"}}>
            <VideoIcon />
            <Text style={styles.Date}>31st Jan - 09:00 am</Text>
        </View>
      </View>
    </ImageBackground>
  );
};

export default MeditationCard;

const styles = StyleSheet.create({
  imageContainer: {
    height: vs(140),
    width: cardWidth,
    borderRadius: s(12),
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    opacity: 0.7,
  },
  CardContent: {
    position: "absolute",
    left: s(10),
    bottom: s(10),
  },
  title: {
    color: "#ffff",
    fontSize: s(12),
    fontWeight: "semibold",
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba( 0 , 0, 0, 0.45)",
  },
  Date:{
    fontSize:s(12),
    color:"#fff",
    marginStart:s(7)
  },
  liveBadge:{
    backgroundColor:"#E41111",
    height:vs(22),
    width:s(39),
    borderRadius:s(90),
    position:"absolute",
    top:vs(7),
    right:s(10),
    justifyContent:"center",
    alignItems:"center",
  },
  liveText:{
    fontSize:s(11),
    fontWeight:"semibold",
    color:"#fff"
  }
});
