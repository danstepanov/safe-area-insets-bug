import { View } from 'react-native';

import './global.css';

export default function App() {
  return (
    <View className="pt-safe flex-1">
      <View className="flex-1 bg-green-200" />
    </View>
  );
}

// export default function App() {
//   return (
//     <View style={{
//       paddingTop: 10,
//       flex: 1,
//     }}>
//       <View className="flex-1 bg-green-200" />
//     </View>
//   );
// }
