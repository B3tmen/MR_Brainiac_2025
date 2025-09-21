import { Tabs, useNavigation } from "expo-router";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { TouchableOpacity } from "react-native";
import { useTranslation } from "react-i18next";


export default function TabsLayout() {
  const { t } = useTranslation();

  return (
    <Tabs>
        <Tabs.Screen name="index" options={{
            title: t('tabs.home'),
            headerTitle: t('tabs.home'),
            tabBarIcon: ({ color }) => <FontAwesome size={28} name="home" color={color} />,
        }} />
        <Tabs.Screen name="scoreboard" options={{
            title: t('tabs.scoreboard'),
            headerTitle: t('tabs.scoreboard'),
            tabBarIcon: ({ color }) => <FontAwesome size={28} name="bar-chart" color={color} />,
        }} />
        <Tabs.Screen name="settings" options={{
            title: t('tabs.settings'),
            tabBarIcon: ({ color }) => (
              <FontAwesome size={28} name="gear" color={color} />
          ),
        }} />
    </Tabs>
  );
}
