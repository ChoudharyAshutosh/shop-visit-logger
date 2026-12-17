import NetInfo from '@react-native-community/netinfo';
import type { Visit } from '../types/visit';

/** Local stand-in for POST /visits. Replace this function with the API client when ready. */
export async function sendVisitToEndpoint(_visit: Visit): Promise<void> {
  const network = await NetInfo.fetch();
  if (!network.isConnected || network.isInternetReachable === false) {
    throw new Error(
      'No internet connection. This visit is saved on this phone.',
    );
  }

  // Model a small request delay so the UI has a real syncing state.
  await new Promise<void>(resolve => setTimeout(resolve, 350));
}
