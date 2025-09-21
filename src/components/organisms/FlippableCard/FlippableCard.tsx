import { ReactNode, useEffect, useRef } from "react";
import { Animated, ImageSourcePropType, TouchableWithoutFeedback, View } from "react-native";
import { Card } from "react-native-paper";
import { styles } from "./index.styles";

interface Props {
    frontContent: ReactNode;
    backImgUrl: ImageSourcePropType;
    isFlipped: boolean;
    onFlip: () => void;
    disabled?: boolean;
}

const FlippableCard = ({ frontContent, backImgUrl, isFlipped, onFlip, disabled }: Props) => {
    const flipAnimation = useRef(new Animated.Value(0)).current;      // Animation value, 0=front, 180=back

    useEffect(() => {
        Animated.spring(flipAnimation, {
            toValue: isFlipped ? 180 : 0,
            friction: 8,
            tension: 10,
            useNativeDriver: true,
        }).start();
    }, [isFlipped]);

    // Interpolate front animation (0deg to 180deg rotation)
    const frontInterpolate = flipAnimation.interpolate({
        inputRange: [0, 180],
        outputRange: ['0deg', '180deg'],
    });

    // Interpolate back animation (180deg to 360deg rotation)
    const backInterpolate = flipAnimation.interpolate({
        inputRange: [0, 180],
        outputRange: ['180deg', '360deg'],
    });

    const frontAnimatedStyle = {
        transform: [{ rotateY: frontInterpolate }],
    };

    const backAnimatedStyle = {
        transform: [{ rotateY: backInterpolate }],
    };

    return (
        <View>
            <TouchableWithoutFeedback onPress={disabled ? undefined : onFlip}>
                <View>
                    <Animated.View style={[styles.flipCard, frontAnimatedStyle, styles.front]}>
                        <Card style={styles.cardFront}>
                            <Card.Content>
                                {frontContent}
                            </Card.Content>
                        </Card>
                    </Animated.View>

                    <Animated.View style={[styles.flipCard, styles.back, backAnimatedStyle]}>
                        <Card style={styles.cardBack}>
                            <Card.Cover source={ backImgUrl } />
                        </Card>
                    </Animated.View>
                </View>
            </TouchableWithoutFeedback>
        </View>
    );
};

export default FlippableCard;