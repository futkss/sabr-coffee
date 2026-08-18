import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"

const handler = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email/Username", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        
        // ✅ تفعيل خاصية "المرور السريع" للاختبار
        if (credentials.email === 'abnalmolik12@gmail.com' && credentials.password === '000000') {
          // نتحقق إذا كان المستخدم موجوداً، وإن لم يكن ننشئه فوراً
          let user = await prisma.user.findFirst({
            where: { OR: [{ email: credentials.email }, { username: credentials.email }] }
          });

          if (!user) {
            // إنشاء المستخدم تلقائياً لأنه غير موجود
            user = await prisma.user.create({
              data: {
                email: 'abnalmolik12@gmail.com',
                username: 'admin',
                name: 'Admin',
                password: await bcrypt.hash('000000', 10),
                role: 'ADMIN'
              }
            });
          }
          return { id: user.id, name: user.name, email: user.email };
        }

        // البحث عن المستخدم الطبيعي
        const user = await prisma.user.findFirst({
          where: {
            OR: [
              { email: credentials.email },
              { username: credentials.email }
            ]
          }
        });

        if (!user || !user.password) return null;

        const isValid = await bcrypt.compare(credentials.password, user.password);
        if (!isValid) return null;

        return { id: user.id, name: user.name, email: user.email };
      }
    })
  ],
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.id = user.id;
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.id) {
        session.user.id = token.id as string;
      }
      return session;
    }
  }
})

export { handler as GET, handler as POST }