import { ReactNode } from "react";
import { View } from "react-native";
import { Button, Modal, Portal, Text } from "react-native-paper";

interface Props {
    visible: boolean;
    onHide: () => void;
    children: ReactNode;
}

const CustomModal = ({ visible, onHide, children }: Props) => {

    const containerStyle = {backgroundColor: 'white', padding: 20, margin: 20 };

    return(
        <Portal>
            <Modal visible={visible} onDismiss={onHide} contentContainerStyle={containerStyle}>
                {children}
            </Modal>
        </Portal>
    );
}

export default CustomModal;