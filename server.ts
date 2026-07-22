import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", village: "Thôn Sơn Thành - Xã Hồ Thầu - Tuyên Quang", timestamp: new Date().toISOString() });
  });

  // AI Assistant endpoint for Son Thanh Village & Ho Thau Commune Tourism Guide
  app.post("/api/chat", async (req, res) => {
    const { message } = req.body;
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Nội dung tin nhắn không hợp lệ" });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      // Offline fallback with rich knowledge base about Thôn Sơn Thành, Xã Hồ Thầu, Tuyên Quang
      const msgLower = message.toLowerCase();
      let reply = "Thôn Sơn Thành thuộc xã Hồ Thầu, tỉnh Tuyên Quang. Đây là vùng đất thơ mộng nằm giữa núi rừng đồi núi chập trùng, nổi tiếng với đồi chè Shan Tuyết cổ thụ, ruộng bậc thang tuyệt đẹp, lễ hội Cấp Sắc của người Dao và ẩm thực vùng cao đặc sắc như xôi ngũ sắc, cá suối nướng, măng trúc!";
      
      if (msgLower.includes("đi") || msgLower.includes("đường") || msgLower.includes("di chuyển") || msgLower.includes("xe")) {
        reply = "Đường đến Thôn Sơn Thành (Xã Hồ Thầu, Tuyên Quang):\n- Từ Hà Nội: Đi theo cao tốc Hà Nội - Lào Cai hoặc Quốc lộ 2 đến trung tâm Tuyên Quang (~130km), sau đó di chuyển về hướng huyện Chiêm Hóa/Hàm Yên để vào Xã Hồ Thầu (~50km).\n- Phương tiện: Xe máy thích hợp cho dân phượt thích ngắm cảnh, hoặc xe khách/ô tô gầm cao để di chuyển an toàn trên đường đèo đồi núi.";
      } else if (msgLower.includes("ăn") || msgLower.includes("món") || msgLower.includes("đặc sản") || msgLower.includes("ẩm thực")) {
        reply = "Đặc sản nổi tiếng tại Sơn Thành - Hồ Thầu:\n1. Trà Shan Tuyết Hồ Thầu cổ thụ thơm đượm hậu ngọt.\n2. Lợn tên tên / Lợn đen bản địa quay hoặc nướng lá mắc mật.\n3. Xôi ngũ sắc nhuộm màu lá rừng tự nhiên.\n4. Cá suối nướng muối ớt & Măng trúc gạt đắng chấm chẩm chéo.\n5. Rượu men lá truyền thống người Dao.";
      } else if (msgLower.includes("chơi") || msgLower.includes("địa điểm") || msgLower.includes("check-in") || msgLower.includes("ảnh") || msgLower.includes("du lịch")) {
        reply = "Các điểm tham quan check-in không thể bỏ qua tại Sơn Thành:\n- Đồi chè Shan Tuyết Hồ Thầu cổ thụ thơ mộng.\n- Ruộng bậc thang đồi Sơn Thành mùa lúa chín vàng óng (tháng 9-10).\n- Nhà văn hóa thôn Sơn Thành - nơi sinh hoạt văn hóa cộng đồng.\n- Suối Cửa Rừng trong mát róc rách mộng mơ.\n- Homestay trải nghiệm văn hóa & tắm lá thuốc người Dao.";
      } else if (msgLower.includes("ở") || msgLower.includes("homestay") || msgLower.includes("nghỉ") || msgLower.includes("phòng")) {
        reply = "Tại Thôn Sơn Thành có các mô hình Homestay du lịch cộng đồng ấm cúng. Du khách được sống cùng bà con bản địa, thưởng thức mâm cơm gia đình người Dao/Tày, ngâm chân tắm lá thuốc rừng và thức dậy giữa biển mây bồng bềnh!";
      }

      return res.json({ reply, source: "offline_knowledge_base" });
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: message,
        config: {
          systemInstruction: `Bạn là trợ lý ảo Du lịch & Văn hóa chuyên trách cho Thôn Sơn Thành, Xã Hồ Thầu, Tỉnh Tuyên Quang.
Hãy trả lời lịch sự, nồng hậu, am hiểu bằng tiếng Việt chuẩn.
Cung cấp thông tin chính xác về:
- Cảnh quan thiên nhiên (đồi núi, ruộng bậc thang, đồi chè Shan Tuyết Hồ Thầu, suối ngàn, biển mây).
- Văn hóa đặc sắc (người Dao, Tày, H'Mông, Lễ Cấp Sắc, Tết Nhảy, điệu múa xòe, trang phục thổ cẩm).
- Đặc sản OCOP & Ẩm thực (Chè Shan Tuyết Hồ Thầu, Cam sành, Mật ong rừng, Măng trúc, Xôi ngũ sắc, Lạp xưởng gác bếp).
- Hướng dẫn lộ trình di chuyển, lưu trú Homestay bản địa, phong tục lưu ý khi tới bản làng.
Trình bày rõ ràng, thân thiện, khuyến khích du khách ghé thăm Sơn Thành!`,
        },
      });

      const reply = response.text || "Xin lỗi, hiện tại không thể kết nối tới dịch vụ phản hồi. Bạn hãy thử lại sau ít phút!";
      return res.json({ reply, source: "gemini_ai" });
    } catch (err: any) {
      console.error("Gemini API Error:", err);
      return res.status(500).json({
        error: "Không thể xử lý yêu cầu AI lúc này",
        reply: "Thôn Sơn Thành, Xã Hồ Thầu, Tuyên Quang luôn chào đón bạn! Bạn có thể tra cứu thông tin địa điểm, đặc sản và homestay trực tiếp trên các mục chuyên đề của trang web."
      });
    }
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
