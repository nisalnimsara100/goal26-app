import { Tabs } from 'expo-router';
import { View, Text, StyleSheet, Platform, Dimensions } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

type IconName = React.ComponentProps<typeof Ionicons>['name'];

function TabIcon({
  name,
  focused,
  isHome,
}: {
  name: string;
  focused: boolean;
  isHome?: boolean;
}) {
  if (isHome) {
    return (
      <View style={s.homeIconOuter}>
        <LinearGradient
          colors={focused ? ['#3B82F6', '#1E40AF'] : ['rgba(59, 130, 246, 0.2)', 'rgba(30, 64, 175, 0.2)']}
          style={[s.homeIconCircle, focused && s.homeIconActiveShadow]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Ionicons name="football" size={26} color={focused ? Colors.white : 'rgba(255,255,255,0.6)'} />
        </LinearGradient>
      </View>
    );
  }

  return (
    <View style={s.iconWrap}>
      {focused && (
        <View style={s.activeCircleOuter}>
          <LinearGradient
            colors={['rgba(59, 130, 246, 0.15)', 'rgba(30, 64, 175, 0.15)']}
            style={s.activeCircle}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Ionicons name={name as any} size={22} color={Colors.white} />
          </LinearGradient>
        </View>
      )}
      {!focused && (
        <Ionicons
          name={name as any}
          size={24}
          color="rgba(255,255,255,0.35)"
        />
      )}
    </View>
  );
}

const s = StyleSheet.create({
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 66,
  },
  activeCircleOuter: {
    width: 48, height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: 'rgba(59, 130, 246, 0.2)',
  },
  activeCircle: {
    width: '100%', height: '100%',
    borderRadius: 24,
    alignItems: 'center', justifyContent: 'center',
  },
  homeIconOuter: {
    width: 56, height: 56,
    borderRadius: 28,
    padding: 3,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  homeIconCircle: {
    width: '100%', height: '100%',
    borderRadius: 27,
    alignItems: 'center', justifyContent: 'center',
  },
  homeIconActiveShadow: {
    shadowColor: '#3B82F6', shadowOpacity: 0.6, shadowRadius: 15, shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
});

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#0D1117',
          borderTopWidth: 0,
          position: 'absolute',
          bottom: 20,
          left: 0,
          right: 0,
          marginHorizontal: 16,
          height: 66,
          borderRadius: 33,
          shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 20, shadowOffset: { width: 0, height: 8 },
          elevation: 10,
          paddingBottom: 0,
          paddingTop: 0,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
        },
        tabBarItemStyle: {
          height: 66,
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        },
        tabBarIconStyle: {
          width: '100%',
          height: '100%',
        },
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="news"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name={focused ? 'newspaper' : 'newspaper-outline'} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="matches"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name={focused ? 'trophy' : 'trophy-outline'} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="football" focused={focused} isHome />
          ),
        }}
      />
      <Tabs.Screen
        name="standings"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name={focused ? 'search' : 'search-outline'} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="pro"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name={focused ? 'person' : 'person-outline'} focused={focused} />
          ),
        }}
      />
      {/* Hidden tabs */}
      <Tabs.Screen name="map" options={{ href: null }} />
    </Tabs>
  );
}
