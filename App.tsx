import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, TextInput, Alert, FlatList } from "react-native";
import { FontAwesome5, FontAwesome, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { NavigationContainer, useNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { initializeApp } from "firebase/app";
import { getDatabase, ref, get, push, set } from "firebase/database";
import AsyncStorage from '@react-native-async-storage/async-storage';


const firebaseConfig = {
  apiKey: "AIzaSyC0XycKc1NmNIiv--ZwmszSofRCSktEB3o",
  authDomain: "mobile-programming-be30e.firebaseapp.com",
  databaseURL: "https://mobile-programming-be30e-default-rtdb.firebaseio.com",
  projectId: "mobile-programming-be30e",
  storageBucket: "mobile-programming-be30e.appspot.com",
  messagingSenderId: "229119335004",
  appId: "1:229119335004:web:e66255134e38531476a499",
};
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const attractions = [
  { id: 1, name: "Pashupatinath Temple", location: "Kathmandu" },
  { id: 2, name: "Swayambhunath", location: "Kathmandu" },
  { id: 3, name: "Boudhanath Stupa", location: "Kathmandu" },
];

const hotels = [
  { id: 1, name: "Hotel Yak & Yeti", location: "Kathmandu", rating: "★★★★★" },
  { id: 2, name: "Hotel Annapurna", location: "Kathmandu", rating: "★★★★☆" },
];

const restaurants = [
  { id: 1, name: "OR2K", cuisine: "Mediterranean" },
  { id: 2, name: "Fire & Ice", cuisine: "Italian" },
];

const transport = [
  { id: 1, route: "Airport → Thamel", type: "Taxi" },
  { id: 2, route: "Thamel → Patan", type: "Bus" },
];

const emergencyContacts = [
  { id: 1, type: "Police", number: "100" },
  { id: 2, type: "Fire", number: "101" },
  { id: 3, type: "Ambulance", number: "102" },
];

const Stack = createNativeStackNavigator();

const Header = ({ title, showBack }: { title: string; showBack?: boolean }) => {
  const navigation = useNavigation<any>();
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { label: "Ghumante", screen: "Dashboard", icon: <FontAwesome name="home" size={20} color="#d81159" /> },
    { label: "Translate", screen: "Translate", icon: <FontAwesome5 name="language" size={20} color="#d81159" /> },
    { label: "Favorites", screen: "Favorites", icon: <FontAwesome name="heart" size={20} color="#d81159" /> },
    { label: "Map", screen: "Map", icon: <FontAwesome5 name="map-marked-alt" size={20} color="#d81159" /> },
    { label: "Emergency", screen: "Emergency", icon: <FontAwesome name="phone" size={20} color="#d81159" /> },
    { label: "Contact Us", screen: "Contact", icon: <FontAwesome name="envelope" size={20} color="#d81159" /> },
  ];

  return (
    <View>
      <View style={styles.header}>
        <View style={styles.logo}>
          <FontAwesome5 name="map-marker-alt" size={24} color="#ff8fab" />
          <Text style={styles.logoText}>{title}</Text>
        </View>
        <TouchableOpacity onPress={showBack ? () => navigation.goBack() : () => setMenuOpen(!menuOpen)} style={styles.hamburger}>
          {showBack ? <Ionicons name="arrow-back" size={24} color="#ff8fab" /> : <FontAwesome name="bars" size={24} color="#ff8fab" />}
        </TouchableOpacity>
      </View>

      {!showBack && menuOpen && <View style={styles.overlay}><TouchableOpacity style={{ flex: 1 }} onPress={() => setMenuOpen(false)} /></View>}

      {!showBack && (
        <View style={[styles.sideMenu, menuOpen ? { left: 0 } : { left: -260 }]}>
          <TouchableOpacity onPress={() => setMenuOpen(false)} style={styles.closeMenu}>
            <Ionicons name="close" size={28} color="#d81159" />
          </TouchableOpacity>
          {menuItems.map((item, index) => (
            <TouchableOpacity key={index} style={styles.menuItem} onPress={() => { setMenuOpen(false); navigation.navigate(item.screen); }}>
              {item.icon}<Text style={styles.menuText}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};

const DashboardCard = ({ title, value, icon, color, onPress }: any) => (
  <TouchableOpacity style={[styles.card, { backgroundColor: color }]} onPress={onPress}>
    {icon}
    <Text style={styles.cardTitle}>{title}</Text>
    <Text style={styles.cardValue}>{value}</Text>
  </TouchableOpacity>
);

const Dashboard = ({ navigation }: any) => (
  <View style={{ flex: 1, backgroundColor: "#ffdde1" }}>
    <Header title="Ghumante Dashboard" />
    <ScrollView contentContainerStyle={styles.dashboard}>
      <Text style={styles.sectionTitle}>Dashboard</Text>

      <View style={styles.cardRow}>
        <DashboardCard title="Attractions" value={`${attractions.length} Places`} color="#ffe5ec" icon={<FontAwesome5 name="map-marked-alt" size={32} color="#d81159" style={{ marginBottom: 8 }} />} onPress={() => navigation.navigate("Attractions")} />
        <DashboardCard title="Hotels" value={`${hotels.length} Hotels`} color="#ffd6d6" icon={<FontAwesome5 name="hotel" size={32} color="#d81159" style={{ marginBottom: 8 }} />} onPress={() => navigation.navigate("Hotels")} />
      </View>

      <View style={styles.cardRow}>
        <DashboardCard title="Restaurants" value={`${restaurants.length} Options`} color="#ffe5d6" icon={<FontAwesome5 name="utensils" size={32} color="#d81159" style={{ marginBottom: 8 }} />} onPress={() => navigation.navigate("Restaurants")} />
        <DashboardCard title="Transport" value={`${transport.length} Routes`} color="#d6f0ff" icon={<FontAwesome5 name="bus" size={32} color="#d81159" style={{ marginBottom: 8 }} />} onPress={() => navigation.navigate("Transport")} />
      </View>

      <View style={styles.cardRow}>
        <DashboardCard title="Emergency Contacts" value={`${emergencyContacts.length} Contacts`} color="#d6ffd6" icon={<FontAwesome name="phone" size={32} color="#d81159" style={{ marginBottom: 8 }} />} onPress={() => navigation.navigate("Emergency")} />
      </View>

      <View style={styles.cardRow}>
        <DashboardCard title="Translate" value="Multiple Languages" color="#ffe0b2" icon={<MaterialIcons name="translate" size={32} color="#d81159" style={{ marginBottom: 8 }} />} onPress={() => navigation.navigate("Translate")} />
        <DashboardCard title="Contact Us" value="Send a message" color="#ffd1ff" icon={<FontAwesome name="envelope" size={32} color="#d81159" style={{ marginBottom: 8 }} />} onPress={() => navigation.navigate("Contact")} />
      </View>
    </ScrollView>
  </View>
);

const GenericListScreen = ({ title, data, renderItem }: any) => (
  <View style={{ flex: 1, backgroundColor: "#ffdde1" }}>
    <Header title={title} showBack />
    <FlatList data={data} keyExtractor={(item) => item.id.toString()} renderItem={renderItem} contentContainerStyle={{ padding: 16 }} />
  </View>
);

const AttractionsScreen = () => (
  <GenericListScreen title="Attractions" data={attractions} renderItem={({ item }) => (
    <View style={styles.itemBox}>
      <Text style={styles.itemTitle}>{item.name}</Text>
      <Text style={styles.itemSubtitle}>{item.location}</Text>
    </View>
  )} />
);

const HotelsScreen = () => (
  <GenericListScreen title="Hotels" data={hotels} renderItem={({ item }) => (
    <View style={styles.itemBox}>
      <Text style={styles.itemTitle}>{item.name}</Text>
      <Text style={styles.itemSubtitle}>{item.location} | {item.rating}</Text>
    </View>
  )} />
);

const RestaurantsScreen = () => (
  <GenericListScreen title="Restaurants" data={restaurants} renderItem={({ item }) => (
    <View style={styles.itemBox}>
      <Text style={styles.itemTitle}>{item.name}</Text>
      <Text style={styles.itemSubtitle}>{item.cuisine}</Text>
    </View>
  )} />
);

const TransportScreen = () => (
  <GenericListScreen title="Transport" data={transport} renderItem={({ item }) => (
    <View style={styles.itemBox}>
      <Text style={styles.itemTitle}>{item.route}</Text>
      <Text style={styles.itemSubtitle}>{item.type}</Text>
    </View>
  )} />
);

const EmergencyScreen = () => (
  <GenericListScreen title="Emergency Contacts" data={emergencyContacts} renderItem={({ item }) => (
    <View style={styles.itemBox}>
      <Text style={styles.itemTitle}>{item.type}</Text>
      <Text style={styles.itemSubtitle}>{item.number}</Text>
    </View>
  )} />
);

const TranslateScreen = () => {
  const [text, setText] = useState("Hello!");
  const [language, setLanguage] = useState("Spanish");
  const handleTranslate = () => { Alert.alert("Translated!", `${text} → ${language} (demo)`); };
  return (
    <View style={{ flex: 1, backgroundColor: "#ffdde1" }}>
      <Header title="Translate" showBack />
      <View style={styles.screenCenter}>
        <Text style={styles.screenText}>Translate Feature Coming Soon</Text>
        <TouchableOpacity style={[styles.card, { backgroundColor: "#ffd6d6", marginTop: 20 }]} onPress={handleTranslate}>
          <Text style={{ fontWeight: "700", fontSize: 18 }}>Translate "{text}" to {language}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const ContactScreen = () => {
  const [name, setName] = useState(""); const [email, setEmail] = useState("");
  const [phone, setPhone] = useState(""); const [message, setMessage] = useState("");
  const [contactInfo, setContactInfo] = useState({ phone: "+977-9808795899", email: "info@ghumante.com", location: "Kathmandu, Nepal" });

  const [pendingCount, setPendingCount] = useState<number>(0);

  const loadPendingCount = async () => {
    try {
      const raw = await AsyncStorage.getItem('pendingMessages');
      const arr = raw ? JSON.parse(raw) : [];
      setPendingCount(arr.length);
    } catch (e) { console.warn('Could not load pending messages count', e); }
  };

  useEffect(() => {
    const fetchContactInfo = async () => {
      try {
        const contactRef = ref(db, 'contactInfo');
        const snapshot = await get(contactRef);
        if (snapshot.exists()) {
          const data = snapshot.val();
          setContactInfo({
            phone: data.phone || contactInfo.phone,
            email: data.email || contactInfo.email,
            location: data.location || contactInfo.location,
          });
        }
      } catch (err: any) { console.error(err); }
    };

    fetchContactInfo();
    loadPendingCount();
  }, []);

  const savePendingMessage = async (m: any) => {
    try {
      const raw = await AsyncStorage.getItem('pendingMessages');
      const arr = raw ? JSON.parse(raw) : [];
      arr.push(m);
      await AsyncStorage.setItem('pendingMessages', JSON.stringify(arr));
      setPendingCount(arr.length);
      console.log('🔒 Message queued locally:', m);
    } catch (e) { console.error('Failed to save pending message', e); }
  };

  const sendPendingMessages = async () => {
    try {
      const raw = await AsyncStorage.getItem('pendingMessages');
      const arr = raw ? JSON.parse(raw) : [];
      if (!arr.length) { Alert.alert('No pending messages', 'There are no queued messages to send.'); return; }
      const failed: any[] = [];
      for (const m of arr) {
        try {
          const messagesRef = ref(db, 'messages');
          const newMessageRef = push(messagesRef);
          await set(newMessageRef, m);
        } catch (err) { failed.push(m); }
      }
      await AsyncStorage.setItem('pendingMessages', JSON.stringify(failed));
      setPendingCount(failed.length);
      if (!failed.length) { Alert.alert('Success', 'All pending messages sent.'); setPendingCount(0); }
      else { Alert.alert('Partial', `${failed.length} messages could not be sent and remain queued.`); }
    } catch (e) { console.error('Error sending pending messages', e); Alert.alert('Error', 'Could not send pending messages.'); }
  };

  const handleSubmit = async () => {
    if (!name || !email || !phone || !message) { Alert.alert("Error", "Please fill all fields"); return; }
    const msg = { name, email, phone, message, timestamp: new Date().toISOString() };
    try {
      const messagesRef = ref(db, 'messages'); const newMessageRef = push(messagesRef);
      await set(newMessageRef, msg);
      Alert.alert("Success", "Your message was saved to the database!");
      setName(""); setEmail(""); setPhone(""); setMessage("");
      await loadPendingCount();
    } catch (err: any) {
      console.error('Save error:', err);
      const text = (err?.message || '').toString();
      if (text.includes('PERMISSION_DENIED') || text.toLowerCase().includes('permission')) {
        // Queue locally
        await savePendingMessage(msg);
        Alert.alert('Queued', 'Write permission denied. Your message has been queued locally.\n\nRetry now?', [
          { text: 'Retry Now', onPress: () => sendPendingMessages() },
          { text: 'OK', style: 'cancel' },
        ]);
      } else {
        await savePendingMessage(msg);
        Alert.alert('Saved locally', 'Could not send message now. It has been queued and will be retried when you press Retry.');
      }
      setName(""); setEmail(""); setPhone(""); setMessage("");
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#ffdde1" }}>
      <Header title="Contact Us" showBack />
      <View style={styles.container}>
        <Text style={styles.title}>Get in Touch</Text>
        <View style={styles.infoBox}><FontAwesome name="phone" size={20} color="#d81159" /><Text style={styles.infoText}>{contactInfo.phone}</Text></View>
        <View style={styles.infoBox}><FontAwesome name="envelope" size={20} color="#d81159" /><Text style={styles.infoText}>{contactInfo.email}</Text></View>
        <View style={styles.infoBox}><FontAwesome5 name="map-marker-alt" size={20} color="#d81159" /><Text style={styles.infoText}>{contactInfo.location}</Text></View>
        <Text style={[styles.title, { marginTop: 24 }]}>Send Message</Text>
        <TextInput placeholder="Your Name" value={name} onChangeText={setName} style={styles.input} />
        <TextInput placeholder="Your Email" value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" />
        <TextInput placeholder="Your Phone" value={phone} onChangeText={setPhone} style={styles.input} keyboardType="phone-pad" />
        <TextInput placeholder="Your Message" value={message} onChangeText={setMessage} style={[styles.input, { height: 120 }]} multiline />
        <TouchableOpacity style={styles.button} onPress={handleSubmit}><Text style={styles.buttonText}>Submit</Text></TouchableOpacity>

        {pendingCount > 0 && (
          <>
            <Text style={{ textAlign: 'center', marginTop: 12, color: '#333' }}>Pending messages: {pendingCount}</Text>
            <TouchableOpacity style={[styles.button, { marginTop: 8, backgroundColor: '#555' }]} onPress={sendPendingMessages}>
              <Text style={styles.buttonText}>Retry Pending ({pendingCount})</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </ScrollView>
  );
};

const LoginScreen = ({ navigation }: any) => (
  <View style={loginStyles.container}>
    <Text style={loginStyles.title}>Ghumante App</Text>
    <TextInput style={loginStyles.input} placeholder="Email" keyboardType="email-address" />
    <TextInput style={loginStyles.input} placeholder="Password" secureTextEntry />
    <TouchableOpacity style={loginStyles.button} onPress={() => navigation.replace('Dashboard')}><Text style={loginStyles.buttonText}>Login</Text></TouchableOpacity>
    <TouchableOpacity onPress={() => navigation.navigate('Register')}><Text style={loginStyles.link}>Don't have an account? Register</Text></TouchableOpacity>
  </View>
);

const RegisterScreen = ({ navigation }: any) => (
  <View style={loginStyles.container}>
    <Text style={loginStyles.title}>Register</Text>
    <TextInput style={loginStyles.input} placeholder="Email" keyboardType="email-address" />
    <TextInput style={loginStyles.input} placeholder="Password" secureTextEntry />
    <TouchableOpacity style={loginStyles.button} onPress={() => { Alert.alert('Success', 'Registered (demo)'); navigation.replace('Login'); }}><Text style={loginStyles.buttonText}>Register</Text></TouchableOpacity>
  </View>
);

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator id="root" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Dashboard" component={Dashboard} />
        <Stack.Screen name="Attractions" component={AttractionsScreen} />
        <Stack.Screen name="Hotels" component={HotelsScreen} />
        <Stack.Screen name="Restaurants" component={RestaurantsScreen} />
        <Stack.Screen name="Transport" component={TransportScreen} />
        <Stack.Screen name="Emergency" component={EmergencyScreen} />
        <Stack.Screen name="Translate" component={TranslateScreen} />
        <Stack.Screen name="Contact" component={ContactScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const loginStyles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#ffdde1" },
  title: { fontSize: 28, fontWeight: "700", textAlign: "center", marginBottom: 20, color: "#d81159" },
  input: { borderWidth: 1, borderColor: "#d81159", borderRadius: 12, padding: 12, marginBottom: 16, backgroundColor: "#fff" },
  button: { backgroundColor: "#d81159", padding: 16, borderRadius: 12, alignItems: "center", marginTop: 8 },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 18 },
  link: { textAlign: "center", marginTop: 16, color: "#d81159", fontWeight: "600" },
});

const styles = StyleSheet.create({
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 16, backgroundColor: "skyblue" },
  logo: { flexDirection: "row", alignItems: "center" },
  logoText: { fontSize: 20, fontWeight: "700", color: "#d81159", marginLeft: 6 },
  hamburger: { padding: 8, backgroundColor: "plum", borderRadius: 30 },
  overlay: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.3)", zIndex: 1 },
  sideMenu: { position: "absolute", top: 0, bottom: 0, left: -260, width: 260, backgroundColor: "#ffe5ec", padding: 16, zIndex: 2 },
  closeMenu: { marginBottom: 16 },
  menuItem: { flexDirection: "row", alignItems: "center", paddingVertical: 12 },
  menuText: { marginLeft: 8, fontWeight: "600", color: "#d81159" },
  dashboard: { flexGrow: 1, padding: 16 },
  sectionTitle: { fontSize: 24, fontWeight: "700", marginBottom: 16, color: "#d81159", textAlign: "center" },
  cardRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 16 },
  card: { flex: 1, padding: 16, borderRadius: 16, marginRight: 8, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 3, alignItems: "center" },
  cardTitle: { fontSize: 16, fontWeight: "600", marginBottom: 4, color: "#d81159" },
  cardValue: { fontSize: 18, fontWeight: "700", color: "#222", textAlign: "center" },
  screenCenter: { flex: 1, justifyContent: "center", alignItems: "center", padding: 16 },
  screenText: { fontSize: 24, fontWeight: "700", color: "#d81159", textAlign: "center" },
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: "700", color: "#d81159", marginBottom: 24, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#d81159", borderRadius: 12, padding: 12, marginBottom: 16, backgroundColor: "#fff" },
  button: { backgroundColor: "#d81159", padding: 16, borderRadius: 12, alignItems: "center", marginTop: 8 },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 18 },
  infoBox: { flexDirection: "row", alignItems: "center", padding: 12, marginBottom: 16, backgroundColor: "#fff", borderRadius: 12, borderLeftWidth: 4, borderLeftColor: "#d81159" },
  infoText: { marginLeft: 12, fontSize: 16, color: "#333", fontWeight: "600" },
  itemBox: { padding: 16, backgroundColor: "#ffe5ec", borderRadius: 12, marginBottom: 12 },
  itemTitle: { fontSize: 18, fontWeight: "700", color: "#d81159" },
  itemSubtitle: { fontSize: 14, color: "#333" },
});
