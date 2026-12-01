# Chuyển Open FE sang Vite

Ngày: 30/11/2026. Baseline: branch develop, commit da55e4fcd9f58b10fcc602f0c07b859daf48150f, working tree sạch trước migration. Không benchmark CRACO theo yêu cầu. Không sửa BE, API, auth/session hoặc logic nghiệp vụ; không deploy/commit/push.

## Cách chạy

Node hỗ trợ: ^20.19.0 hoặc >=22.12.0 theo Vite8. Máy kiểm tra Node20.20.0/npm11.21.1; `.nvmrc` ghi phiên bản đã dùng.

```sh
npm ci
npm start
npm test
npm run lint
npm run build
```

- `npm start` hoặc `npm run dev`: Vite tại cổng3200, strictPort để không tự nhảy sang cổng khác.
- `npm run preview`: xem production build tại cổng3200; cần dừng dev trước vì dùng cùng cổng. Preview dành kiểm tra local, không phải server production.
- `npm test`: Jest độc lập, chạy một lần; `npm run test:watch` để watch.
- `npm run build`: vẫn xuất `build/`, source maps tắt. Asset có hash nằm trong `build/assets/` thay cho CRA `build/static/`; cập nhật rule cache/đường asset nếu static server bên ngoài giới hạn theo `/static/`. Khi deploy cần static server có SPA fallback cho deep link UI; API phải route tới backend, không fallback HTML.
- Npm/package-lock.json là quy trình chuẩn. Yarn lock cũ đã bỏ để không giữ dependency CRACO/React Scripts lỗi thời song song. `.npmrc` giữ legacy-peer-deps vì react-kanban khai báo React16/17 peer nhưng app hiện dùng React18; không hạ React hoặc nâng các thư viện nghiệp vụ để ép install.

## Thay đổi

- Thêm Vite8.4.0 và @vitejs/plugin-react6.3.0. Bỏ @craco/craco, craco-antd, craco-less, less-loader, react-scripts và craco.config.js.
- Chuyển203 file thực sự có JSX từ .js sang .jsx bằng parser, cập nhật import có ghi rõ đuôi .js. File JS thuần giữ nguyên. Các rename không thay nội dung nghiệp vụ.
- Alias các thư mục/module gốc src trong vite.config.mjs để giữ import App, DataContext, containers/..., pages/... như baseUrl của CRA. jsconfig.json tiếp tục phục vụ IDE; NODE_PATH cũ trong .env không còn điều khiển resolver.
- Chuyển public/index.html lên root, khai báo module entry /src/index.jsx và thay %PUBLIC_URL% bằng %BASE_URL%. Thư mục public còn lại giữ cách truy cập tài nguyên ở root.
- Less dùng compiler less trực tiếp với javascriptEnabled:true, giữ cấu hình tương đương CRACO cũ; không đổi theme/layout.
- Jest29.7/babel-jest/jsdom độc lập qua jest.config.cjs + babel.config.cjs. CSS và asset stub phục vụ test. ESLint giữ react-app/react-app-jest rules; khai báo trực tiếp các dependency parser trước đây do React Scripts mang theo. Không nới rule hay thêm eslint-disable.
- Các test ReactDOM dùng bound root.render trong act để phân biệt với Testing Library render; giữ act cần thiết và các assertion.

## Biến môi trường và API

Gateway/configs, RequestUtils, jwtService và useLogin được đối chiếu byte với baseline và giữ nguyên. Backend mặc định hiện tại vẫn là http://127.0.0.1:9765, đăng nhập gọi /auth/sign-in; không tự đổi sang FE origin hoặc thêm prefix /api. Không thêm proxy khi baseline chưa có proxy.

Vite tự xử lý process.env.NODE_ENV. Biến cũ REACT_APP_TENANT_REMOTE_OVERRIDES được mapping riêng bằng loadEnv/define để giữ hành vi module hiện hữu; không define hoặc nhúng toàn bộ process.env. Production vẫn bỏ qua dev override theo kiểm tra có sẵn. Với biến mới, dùng VITE_* và import.meta.env theo tài liệu Vite; các biến frontend đều công khai, không chứa secret. Sau khi sửa env cần khởi động lại dev server và build lại nếu phát hành.

Checkout này có TenantRoutes/Profile5tab trước migration; migration giữ nguyên trạng thái baseline đó, không tự phục hồi hoặc loại bỏ tính năng khác. Không dùng kết quả các working tree P0–P4 trước đây làm bằng chứng cho checkout này.

## Kiểm chứng thực chạy

- Baseline test:98 test/25 suites. Sau migration Jest độc lập:98 test/25 suites, toàn bộ đạt.
- `npm run lint`: không lỗi/cảnh báo trên src và các config/test stubs. Prettier các config và file có sửa nội dung đạt; rename thuần giữ formatting gốc để tránh diff nghiệp vụ không cần thiết.
- Production build thành công; có cảnh báo chunk >500kB (main/editor/dashboard). Không tăng ngưỡng hoặc tắt cảnh báo để che; tối ưu chia bundle là việc riêng. Không cam kết hệ số tăng tốc khi không đo CRACO.
- Clean npm ci trong thư mục riêng không có node_modules/build sẵn, sau đó test98/25 và build thành công. Không phụ thuộc công cụ ở ERP-FE hoặc React Scripts.
- Dev server mặc định3200 đã khởi động; smoke dùng cổng3310 riêng để không chạm session người dùng, thấy [vite] connected và màn login render đúng.
- Browser production build với API fixture local riêng3331: login synthetic, Profile có dữ liệu, Lead/đơn/kho render, reload deep link kho thành công; không Uncaught runtime errors tại các màn đã kiểm tra. Less/style được kiểm tra trực quan. Fixture chỉ rewrite URL API trong response JS của server QA; source/build giao người dùng giữ URL backend gốc. Không gọi BE-live, không gửi mật khẩu thật, không mutation dữ liệu thật.
- Audit lockfile không còn package CRACO/React Scripts/less-loader; bundle không còn process.env chưa thay thế và không có source map. Git diff --check đạt.

Không kiểm thử mọi nghiệp vụ hoặc OAuth/remote thực. Browser smoke với fixture không phải nghiệm thu E2E backend. Các cảnh báo/deprecation dependency cũ như optional fsevents vẫn được ghi nhận; migration không phải nâng bảo mật toàn bộ thư viện.

## Tài liệu tham chiếu

- https://vite.dev/guide/
- https://vite.dev/guide/features
- https://vite.dev/guide/env-and-mode
- https://vite.dev/config/shared-options
- https://jestjs.io/docs/getting-started
