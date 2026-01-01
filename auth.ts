import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            credentials: {
                userName: { label: 'userName' },
                password: { label: 'email', type: 'password' },
            },
            authorize: async (credentials) => {
                if (credentials.password === 'admin' && credentials.userName === 'admin') {
                    return {
                        id: '1',
                        name: 'admin'
                    }
                }
                return null
            }
        }),
    ],
})
