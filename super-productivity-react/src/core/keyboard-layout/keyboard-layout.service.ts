// Stub keyboard layout service for React version
export type KeyboardLayout = any;
export type NavigatorWithKeyboard = any;
export type NavigatorKeyboard = any;

export class KeyboardLayoutService {
  static layout: any = {};
  
  static getLayout() {
    return 'en-US';
  }
  
  static saveUserLayout(layout: any) {
    this.layout = layout;
  }
}

