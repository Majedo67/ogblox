import SwiftUI

@main
struct OGBLOXApp: App {
    var body: some Scene { WindowGroup { WelcomeView() } }
}

struct WelcomeView: View {
    var body: some View {
        ZStack {
            LinearGradient(colors: [Color(red: 0.08, green: 0.18, blue: 0.31), Color(red: 0.03, green: 0.06, blue: 0.11)], startPoint: .top, endPoint: .bottom).ignoresSafeArea()
            VStack(spacing: 18) {
                Text("OGBLOX").font(.system(size: 38, weight: .black, design: .rounded)).foregroundStyle(.white)
                Text("Play. Create. Share.").font(.title2.bold()).foregroundStyle(.cyan)
                Button("Play as Guest") {}
                    .buttonStyle(.borderedProminent)
                Button("Create an Account") {}
                    .buttonStyle(.bordered)
                Button("Sign In") {}
                    .buttonStyle(.bordered)
                Text("Independent 2016-inspired project").font(.caption).foregroundStyle(.white.opacity(0.6))
            }.padding()
        }
    }
}