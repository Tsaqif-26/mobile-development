import { LinkingOptions } from '@react-navigation/native';
import { Linking, Alert } from 'react-native';

const LinkingConfig: LinkingOptions<any> = {
  prefixes: ['miniecom://'],
  config: {
    screens: {
      MainTabs: {
        screens: {
          HomeStack: {
            screens: {
              TopTabs: 'home',
              Cart: 'cart',
              Checkout: 'checkout',
              ProductDetail: {
                path: 'product/:id',
                parse: {
                  id: (id: string) => {
                    const num = Number(id);
                    if (Number.isNaN(num) || num <= 0) {
                      Alert.alert('Tautan tidak valid', 'Dialihkan ke beranda');
                      return 0;
                    }
                    return num;
                  },
                },
              },
            },
          },
          Profile: 'profile',
        },
      },
      Login: 'login',
    },
  },
  subscribe(listener) {
    const onReceiveURL = ({ url }: { url: string }) => listener(url);
    const sub = Linking.addEventListener('url', onReceiveURL);
    return () => sub.remove();
  },
};

export default LinkingConfig;
