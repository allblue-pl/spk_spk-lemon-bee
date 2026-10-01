
// export type TS0RequiredArray<T> = Array<TS0RequiredObject<T>>;

// export type TS0RequiredObject<T> = {
//   // 1. We wrap NonNullable<T[K]> to strip 'undefined' from the property type before evaluating it
//   [K in keyof T]-?: NonNullable<T[K]> extends Function
//     ? NonNullable<T[K]>
//     : NonNullable<T[K]> extends Array<infer U>
//     ? TS0RequiredArray<U>
//     : NonNullable<T[K]> extends new (...args: any[]) => any
//     ? NonNullable<T[K]>
//     : NonNullable<T[K]> extends object
//     ? TS0RequiredObject<NonNullable<T[K]>>
//     : NonNullable<T[K]>;
// } & {}; // 2. The '& {}' forces TypeScript to flatten and display the resolved type immediately

// type LBLayouts = {
//     Account?: new () => Layout,
//     Body?: new () => Layout,
//     LogIn?: new () => Layout,
//     LogIn_Form?: new () => Layout,
//     Main?: new () => Layout,
//     RemindPassword?: new () => Layout,
//     ResetPassword?: new () => Layout,
//     TopMenu?: new () => Layout,
//     UserInfo?: new () => Layout,
// }
// type LBLayouts_Parsed = TS0RequiredObject<LBLayouts>;

// type LBSystemPresets = {
//     layouts?: LBLayouts,
// };
// export type LBSystemPresets_Parsed = TS0RequiredObject<LBSystemPresets> & {
//     uris: {
//         account: string,
//     },
// };

// function test(presets: LBSystemPresets_Parsed): void {
//     console.log(presets.layouts.Account);
// } 