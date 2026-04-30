import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { UserI } from "../pages/admin/Reports";

export interface UserStoreI {
    user: Partial<UserI>;
    token?: string;

    setAuth: (data: { user: Partial<UserI>; token: string }) => void;
    setUser: (u: Partial<UserI>) => void;
    logout: () => void;
}

export const useUserStore = create<UserStoreI>()(
    persist(
        (set) => ({
            user: {},
            token: undefined,
            company: {},

            setAuth: ({ user, token }) =>
                set({
                    user,
                    token,
                }),

            setUser: (u) =>
                set((state) => ({
                    user: {
                        ...state.user,
                        ...u,
                    },
                })),

            logout: () =>
                set({
                    user: {},
                    token: undefined,
                }),
        }),
        {
            name: "_jdncjnsckchsbchkbcknsncknksjncchbfk",
            storage: createJSONStorage(() => localStorage),

            partialize: (state) => ({
                user: state.user,
                token: state.token,
            }),
        }
    )
)