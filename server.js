const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// ================= 你的班级名单（共112人） =================
const ROSTER = [
  { id: '202312320352', name: '胡周洁' }, { id: '202405440301', name: '黄尹轩' },
  { id: '202309540922', name: '李光宇' }, { id: '202412140511', name: '何亚深' },
  { id: '202415120820', name: '廖伊灵' }, { id: '202417120635', name: '付建秀' },
  { id: '202417120636', name: '李正焱' }, { id: '202417441217', name: '王杰' },
  { id: '202301340404', name: '郭欢' }, { id: '202501540811', name: '申鑫怡' },
  { id: '202509140424', name: '王锐' }, { id: '202509140541', name: '吉克尔布' },
  { id: '202510140127', name: '魏琳欣' }, { id: '202510140328', name: '王祥宇' },
  { id: '202511441021', name: '刘明其' }, { id: '202512140303', name: '李杰' },
  { id: '202513640110', name: '吴小龙' }, { id: '202513640101', name: '胡涛' },
  { id: '202605140410', name: '谢雨湖' }, { id: '202605140414', name: '彭洪艳' },
  { id: '202605140418', name: '陈潇丽' }, { id: '202605140531', name: '陈忍托' },
  { id: '202605140533', name: '冯欣悦' }, { id: '202605140534', name: '杨翼' },
  { id: '202605140607', name: '黄淼' }, { id: '202605140616', name: '阿西牛牛木' },
  { id: '202605140639', name: '廖燕' }, { id: '202605140814', name: '李宇萱' },
  { id: '202605141035', name: '付子芸' }, { id: '202605141037', name: '李凌苇' },
  { id: '202605141125', name: '王玉瑞' }, { id: '202605141126', name: '康凤芝' },
  { id: '202605141127', name: '伍占次发' }, { id: '202605141307', name: '廖晶晶' },
  { id: '202605141311', name: '欧迅' }, { id: '202610140106', name: '张婷婷' },
  { id: '202610140111', name: '刘馨安' }, { id: '202610140112', name: '吕启佳' },
  { id: '202610140113', name: '李欣怡' }, { id: '202610140116', name: '刘雪' },
  { id: '202610140209', name: '黑日小红' }, { id: '202610140228', name: '李梓晗' },
  { id: '202610140234', name: '张雯' }, { id: '202610140323', name: '袁萍' },
  { id: '202610140325', name: '颜雨丹' }, { id: '202610140327', name: '徐艺华' },
  { id: '202610140346', name: '曾钰翔' }, { id: '202610140348', name: '甘斯维' },
  { id: '202610140350', name: '吉扎子精木' }, { id: '202610140542', name: '李智杰' },
  { id: '202610140548', name: '童星宇' }, { id: '202610140549', name: '李浪' },
  { id: '202610140555', name: '罗欣怡' }, { id: '202610140556', name: '王雯婷' },
  { id: '202610140558', name: '彭佳韵' }, { id: '202610240826', name: '敬旭飞' },
  { id: '202610240828', name: '何强' }, { id: '202610240829', name: '郑淦杰' },
  { id: '202610240903', name: '向知行' }, { id: '202610240910', name: '李成' },
  { id: '202610240918', name: '韦启行' }, { id: '202610240919', name: '杨开文' },
  { id: '202610240921', name: '李昀祚' }, { id: '202610440613', name: '伍小群' },
  { id: '202610440621', name: '郑莫子合' }, { id: '202610440624', name: '陈俊杰' },
  { id: '202610440635', name: '孙成希' }, { id: '202610440643', name: '刘聪' },
  { id: '202611140231', name: '谢汶言' }, { id: '202611140819', name: '黄丽丹' },
  { id: '202611140931', name: '杨伟康' }, { id: '202611140933', name: '柴义翔' },
  { id: '202611441006', name: '曾文静' }, { id: '202611441007', name: '毛玉玲' },
  { id: '202611441010', name: '胡锐' }, { id: '202611441011', name: '冯雅倪' },
  { id: '202611441013', name: '李林锦' }, { id: '202611441016', name: '张芸熙' },
  { id: '202611441019', name: '张姝彤' }, { id: '202611441101', name: '喻奇' },
  { id: '202611441110', name: '王仕尧' }, { id: '202611441127', name: '侯正杰' },
  { id: '202611741618', name: '冯钰博' }, { id: '202615140221', name: '王俊熙' },
  { id: '202615140323', name: '曹正旋' }, { id: '202615140325', name: '潘金龙' },
  { id: '202615140401', name: '杨淇亿' }, { id: '202615140411', name: '王鑫' },
  { id: '202615140412', name: '王嘉豪' }, { id: '202616140101', name: '李睿琦' },
  { id: '202616140102', name: '郑佳鑫' }, { id: '202616140104', name: '曾晓琴' },
  { id: '202616140106', name: '黄诗函' }, { id: '202616140321', name: '张洲' },
  { id: '202616140333', name: '赵伊' }, { id: '202616240626', name: '李子琪' },
  { id: '202616240628', name: '辛奥' }, { id: '202616240629', name: '景静茹' },
  { id: '202616240632', name: '白静' }, { id: '202616240721', name: '魏源' },
  { id: '202616240807', name: '陈庆泉' }, { id: '202616340401', name: '何雨辰' },
  { id: '202616340405', name: '何茂' }, { id: '202616340407', name: '姚海心' },
  { id: '202616340408', name: '陈惠珊' }, { id: '202616340411', name: '谢露' },
  { id: '202616340415', name: '冯静兮' }, { id: '202616340435', name: '薛梦婷' },
  { id: '202616340439', name: '马菲菲' }, { id: '202616440905', name: '王诗绮' },
  { id: '202616440918', name: '彭慧琳' }, { id: '202616440922', name: '李峻熙' }
];
// ==========================================================

const checkedIn = {}; 
// 教室坐标，允许签到距离 500 米（防止定位漂移导致签不上）
const CLASSROOM_LOC = { lat: 30.81448801, lng: 106.06784008 };    
const MAX_DISTANCE = 500; 

app.get('/api/absent', (req, res) => {
  const absent = ROSTER.filter(s => !checkedIn[s.id]);
  res.json({ total: ROSTER.length, checked: ROSTER.length - absent.length, absentList: absent });
});

app.post('/api/reset', (req, res) => {
  for (let key in checkedIn) delete checkedIn[key];
  res.json({ ok: true });
});

app.post('/api/checkin', (req, res) => {
  const { studentId, lat, lng } = req.body;
  const student = ROSTER.find(s => s.id === studentId);
  if (!student) return res.status(400).json({ ok: false, error: '学号不在名单中，请检查是否输错' });
  if (checkedIn[studentId]) return res.json({ ok: true, duplicate: true, name: student.name, distance: checkedIn[studentId].distance });

  let distance = null;
  if (lat && lng) {
    const R = 6371000;
    const dLat = (lat - CLASSROOM_LOC.lat) * Math.PI / 180;
    const dLng = (lng - CLASSROOM_LOC.lng) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(CLASSROOM_LOC.lat * Math.PI / 180) * Math.cos(lat * Math.PI / 180) * Math.sin(dLng/2) * Math.sin(dLng/2);
    distance = Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)));
    if (distance > MAX_DISTANCE) return res.status(400).json({ ok: false, error: `距离太远（${distance}米），必须在 ${MAX_DISTANCE} 米内`, distance });
  }

  checkedIn[studentId] = { time: new Date(), distance };
  res.json({ ok: true, name: student.name, distance, duplicate: false });
});

app.use(express.static(path.join(__dirname)));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ 签到服务已启动！`);
});
