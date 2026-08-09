<h1 align="center">MongoModel</h1>

<p align="center">
  <strong>Visual MongoDB Data Model Editor สำหรับทีมที่คิด ออกแบบ และอธิบายระบบเป็นภาษาไทย</strong>
  <br />
  วาง collection บน canvas · สร้าง workflow · เก็บ shared brain · sync แบบ real-time · เปิดให้ AI ทุก model อ่านต่อผ่าน MCP
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-000000?logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=0B1F33" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white" alt="TypeScript strict" />
  <img src="https://img.shields.io/badge/MCP-35_tools-7C3AED" alt="MCP 35 tools" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-22C55E" alt="MIT License" /></a>
</p>

<p align="center">
  <a href="docs/preview.png">
    <img src="docs/preview.png" alt="MongoModel Designer แสดง business key, key ผสม และ relation ระหว่าง collection" width="100%" />
  </a>
  <br />
  <sub>Designer รุ่นปัจจุบัน — business key และ key ผสมอยู่บนแถบด้านบนของ collection พร้อมเส้น relation แบบ field → field</sub>
</p>

> [!NOTE]
> MongoModel เป็นเครื่องมือ **ออกแบบและสร้างโค้ด** ไม่ได้เชื่อมต่อหรือแก้ข้อมูลใน MongoDB จริง จึงทดลอง model ได้โดยไม่แตะฐานข้อมูลปลายทาง

## ทำอะไรได้บ้าง

| งาน | ความสามารถ |
|---|---|
| **ออกแบบ model แบบมองเห็นภาพ** | ลากวาง collection, nested field, `Array<Object>`, enum, default, required และชนิดข้อมูล MongoDB รวม `Decimal128` |
| **จัดการ key และ index** | `_id`, business key, unique, sparse, compound index และ key ผสมที่กำหนดลำดับสมาชิกได้ |
| **เชื่อมความสัมพันธ์อย่างชัดเจน** | relation แบบ field → field, reference/embed, `1:1` / `1:N` / `N:N`, เส้นข้าม diagram และเส้นสรุป key ผสม |
| **ดูแลผังขนาดใหญ่** | หลาย project, หลาย diagram, ค้นหา, จัดผังอัตโนมัติ, compact LOD ตอนซูมออก และจำ viewport แยกแต่ละ diagram |
| **ตรวจคุณภาพก่อนนำไปใช้** | lint ทั้ง workspace, ตรวจชนิด FK, business key, index, คำอธิบายภาษาไทย และกฎสำหรับฟิลด์ตัวเลขการเงิน |
| **อธิบายขั้นตอนธุรกิจให้ AI** | วาด workflow แบบ node/edge, จัดผังบน→ล่างด้วย ELK, ผูก API และ CRUD กับ collection/field ด้วย stable ID, ดู “Schema ที่เกี่ยวข้อง” และเปิดโหมด 3D เพื่อเดินสำรวจ topology เดียวกับผังต้นแบบ |
| **ส่งออกงานต่อได้ทันที** | สร้าง mongosh, Go, Mongoose, TypeScript, Markdown, Wiki, sample JSON และไฟล์ diagram JSON |
| **ทำงานร่วมกับ AI** | MCP 35 tools ผ่าน HTTP หรือ stdio พร้อม shared brain สำหรับ goal, rule, decision, task และ handoff ทำให้เปลี่ยน model/agent แล้วอ่านงานต่อได้ |
| **ทำงานแบบ real-time** | autosave และ SSE แจ้ง UI ภายในประมาณ 250ms; agent รอ `projectRev` ใหม่ผ่าน MCP long-poll ได้ โดยแต่ละ browser tab ยังเลือก diagram ได้อิสระ |

## หน้าจอจริง

กดภาพเพื่อเปิดขนาดเต็ม

<p align="center">
  <a href="docs/screenshots/workflow-3d.png">
    <img src="docs/screenshots/workflow-3d.png" alt="Workflow 3D แสดง Step, transition, branching และตัวละครที่เดินตามผังจริง" width="100%" />
  </a>
  <br />
  <strong>สำรวจ Workflow 3D แบบ interactive</strong>
  <br />
  <sub>ตำแหน่งและกิ่งยึดผัง 2D เดิม เส้นกับลูกศรแสดงทิศทาง ลูกแสงเคลื่อนตาม transition และตัวละครเดินไปยัง Step ที่คลิก</sub>
</p>

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/screenshots/project-home.png"><img src="docs/screenshots/project-home.png" alt="หน้าเลือกและจัดการโปรเจกต์ของ MongoModel" /></a>
      <br /><strong>1. จัดการหลายโปรเจกต์</strong>
      <br />สร้าง นำเข้า เปลี่ยนชื่อ ลบ หรือเปิด Wiki จากหน้าเดียว พร้อมจำนวน diagram, collection และ MCP endpoint ที่ใช้งานได้ทันที
    </td>
    <td width="50%" valign="top">
      <a href="docs/screenshots/composite-key-mapping.png"><img src="docs/screenshots/composite-key-mapping.png" alt="รายละเอียด mapping ของ relation แบบ key ผสม" /></a>
      <br /><strong>2. Key ผสมแสดงเป็นเส้นเดียว</strong>
      <br />รวมหลาย field เป็น compound key แล้วคลิกเส้นเพื่อดู mapping รายคู่ เช่น <code>branch.holdingcode → company.holdingcode</code>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/screenshots/code-generation.png"><img src="docs/screenshots/code-generation.png" alt="ศูนย์สร้างโค้ดจาก MongoModel" /></a>
      <br /><strong>3. สร้างโค้ดจาก diagram</strong>
      <br />ดูและคัดลอกผลลัพธ์ 8 รูปแบบในหน้าต่างเดียว ตั้งแต่ mongosh, Go, Mongoose และ TypeScript ไปจนถึง Wiki และ JSON
    </td>
    <td width="50%" valign="top">
      <a href="docs/screenshots/wiki-graph.png"><img src="docs/screenshots/wiki-graph.png" alt="Wiki graph แสดงข้าง MongoModel canvas" /></a>
      <br /><strong>4. Wiki และกราฟทั้ง workspace</strong>
      <br />เปิดเอกสารข้าง canvas โดยไม่เสีย state เดิม และสำรวจ collection, type กับ relation ข้ามทุก diagram ผ่านกราฟแบบ interactive
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/screenshots/workflow-login.png"><img src="docs/screenshots/workflow-login.png" alt="Workflow Login จัดผังจากบนลงล่างและแสดง Schema ที่เกี่ยวข้อง" /></a>
      <br /><strong>5. เห็น Workflow และ Schema ที่ใช้ในจอเดียว</strong>
      <br />ปุ่มจัดผังวางขั้นตอนบน→ล่างอัตโนมัติ ส่วนแผงด้านขวาสรุปเฉพาะ collection, field และ CRUD ที่ workflow อ้างถึง พร้อมกดกลับไปยัง Schema
    </td>
    <td width="50%" valign="top">
      <a href="docs/screenshots/workflow-step-details.png"><img src="docs/screenshots/workflow-step-details.png" alt="รายละเอียดขั้นตอน Workflow ที่ผูก CRUD กับ shopusers และ shopuseraccesslogs" /></a>
      <br /><strong>6. ผูก CRUD กับ Schema โดยตรง</strong>
      <br />หนึ่งขั้นตอนอ้างได้หลาย collection เลือก field ได้ละเอียด และเปิดกลับไปยัง Schema จุดเดิมได้ทันทีด้วย stable ID
    </td>
  </tr>
</table>

## เริ่มใช้งานภายใน 2 นาที

ต้องมี Node.js 20.9 ขึ้นไป

```bash
git clone https://github.com/jaturapornchai/mongomodeleditor.git
cd mongomodeleditor
npm ci
npm run dev
```

เปิด [http://localhost:3100](http://localhost:3100)

จากนั้น:

1. สร้าง project และ diagram
2. เพิ่ม collection กับ field พร้อมคำอธิบายภาษาไทย
3. ทำเครื่องหมาย business key หรือรวมหลาย field เป็น key ผสม
4. ลาก relation จาก field ฝั่งลูกไปยัง business key ฝั่งแม่
5. เปิด **Workflow** เพื่อวาดขั้นตอนธุรกิจเอง หรือเริ่มจากแม่แบบ **Login**
6. กด **🎮 เดิน 3D** เพื่อสำรวจขั้นตอนและ branching ในแท็บใหม่
7. กด **ตรวจ** แล้วเลือก **สร้างโค้ด**, **Wiki** หรือ **ส่งให้ AI**

### รันด้วย Docker Desktop

```bash
npm run docker:up
```

- UI: [http://localhost:3100](http://localhost:3100)
- MCP: `http://localhost:3100/mcp`
- ข้อมูล: `./data/projects.json` บนเครื่อง host
- หยุดระบบ: `npm run docker:down`
- ดู log: `npm run docker:logs`

Docker bind เฉพาะ `127.0.0.1:3100` และ mount โฟลเดอร์ `data/` ไว้ จึงสร้าง container ใหม่ได้โดยข้อมูลไม่หาย

## แนวคิดสำคัญของ model

### Business key ก่อน relation

relation ต้องอ้าง field ระดับบนที่เป็น business key เช่น `holdingcode`, `companycode` หรือ `unitcode` ไม่อ้าง `guidfixed` เพราะ identity ภายในแบบนี้ไม่พกพาเมื่อ export/import หรือย้ายเครื่อง

### Key ผสมเป็นหนึ่งหน่วย

field ที่อยู่ใน `keygroup` เดียวกันจะแสดงเป็น key เดียว เช่น `holdingcode + companycode` เลือกได้ว่าจะเป็น compound unique index หรือ index ธรรมดา และ relation หลายคู่ระหว่าง keygroup เดียวกันจะแสดงเป็นเส้นสรุปเส้นเดียวโดยยังเก็บ mapping ราย field ครบ

### คำอธิบายไทยเป็นส่วนหนึ่งของ schema

collection และ field ที่สร้างหรือแก้ต้องมีคำอธิบายภาษาไทย ทั้ง UI และ MCP ตรวจเงื่อนไขเดียวกัน ทำให้ data dictionary และ Wiki ที่สร้างออกมาอ่านต่อได้ทันที

## Workflow สำหรับ vibe coding

Workflow ใช้อธิบายว่า feature ทำงานอย่างไร โดยเก็บขั้นตอน, เงื่อนไข, API, input/output, business rule, error และ CRUD ที่แตะ collection/field จริงใน model ตัวอย่างแม่แบบ **Login** ครอบคลุมรับ credentials → ตรวจผู้ใช้ → ตรวจรหัสผ่าน → สร้าง session → ตอบผลสำเร็จ/ปฏิเสธ

วิธีใช้:

1. เปิด project แล้วกด **Workflow**
2. สร้างผังว่างหรือเลือก **Login template**
3. เชื่อมการ์ดและระบุ `Create / Read / Update / Delete` ที่แต่ละขั้นตอนใช้ แผง **Schema ที่เกี่ยวข้อง** จะรวม collection, field และ operation จาก `dataAccess` ให้เอง
4. กด **จัดผัง** เพื่อเรียงขั้นตอนบน→ล่าง หรือใช้ **↶ / ↷** และ `Ctrl+Z / Ctrl+Y` เพื่อย้อน/ทำซ้ำ แล้วกด **เปิดใน Schema** เพื่อไปยัง collection/field ที่อ้างถึง
5. กด **🎮 เดิน 3D** แอปจะบันทึกงานก่อนเปิดแท็บใหม่ โดยเริ่มที่ Step ที่เลือกหรือจุดเริ่มต้น ใช้เมาส์ซ้ายหมุน เมาส์ขวาเลื่อน ล้อเมาส์ซูม และคลิก Step ให้ตัวละครเดินตามเส้นทางสั้นสุด
6. กด **ตรวจ** เพื่อหา step ที่ไปไม่ถึง, decision ที่ไม่มีทางออก หรือ reference ที่หลุดจาก schema
7. กด **ส่งให้ AI** เพื่อคัดลอก Markdown + Mermaid ที่มีหัวข้อ Schema หรือให้ MCP เรียก `get_project_context` / `get_workflow` ซึ่งคืน `schemas` ชุดเดียวกับหน้าเว็บ

โหมด 3D รักษาลำดับ X/Y และ branching จากผังต้นแบบ มีรายละเอียด Step, Schema/CRUD, จำนวน Step ที่สำรวจ, ย้อนขั้นก่อนหน้าและเริ่มใหม่ได้ แต่เป็น viewer สำหรับทำความเข้าใจ ไม่ใช่ editor หรือ workflow runtime

Workflow ใช้ collection และ field ID เดียวกับ model จึง rename ได้โดย reference ไม่หลุด, autosave และ sync ด้วย `rev` ชุดเดียวกัน ไม่ต้องตั้งค่าเพิ่มนอกจากเปิด project เดิม ข้อจำกัดคือแอปไม่เรียก API หรือ execute business process ให้เอง

## รูปแบบที่ส่งออกได้

| รูปแบบ | ผลลัพธ์ |
|---|---|
| **mongosh** | `createCollection`, `$jsonSchema` validator และ `createIndex` |
| **Go** | struct พร้อม `bson` / `json` tags, nested struct, `ObjectID` และ `Decimal128` |
| **Mongoose** | Schema, `ref`, enum, default, required, unique และ compound indexes |
| **TypeScript** | interface, nested type และ enum แบบ union |
| **Markdown** | data dictionary ภาษาไทย |
| **Wiki** | `Home.md`, `collections/`, `types/`, wikilink และ Mermaid graph |
| **ตัวอย่าง** | sample JSON document ของแต่ละ collection |
| **JSON** | diagram สำหรับสำรอง นำเข้า หรือประมวลผลต่อ |

Wiki เปิดดูในแอปได้ทั้งแบบแผงข้าง canvas และลิงก์ตรง `/wiki/<ชื่อโปรเจกต์>` พร้อม Explorer, backlinks, graph และค้นหาด้วย `Ctrl+K`

## เชื่อม AI ผ่าน MCP

MongoModel ใช้ข้อมูลชุดเดียวกันสำหรับ UI และ MCP ทุก mutation ต้องระบุชื่อ `project` และบันทึกลง `data/projects.json` ทันที

### Streamable HTTP

รันเว็บด้วย `npm run dev` หรือ Docker แล้วเพิ่ม config นี้ใน MCP client:

```json
{
  "mcpServers": {
    "mongomodel": {
      "url": "http://localhost:3100/mcp"
    }
  }
}
```

### stdio

client สามารถ spawn process โดยไม่ต้องรันเว็บ:

```json
{
  "mcpServers": {
    "mongomodel": {
      "command": "npm",
      "args": ["run", "--silent", "--prefix", "D:/mongomodel", "mcp:stdio"]
    }
  }
}
```

> เปลี่ยน `D:/mongomodel` ให้ตรงกับ path ที่ clone และคง `--silent` ไว้เพื่อไม่ให้ npm banner ปนใน JSON-RPC

MCP tools ครอบคลุม:

- project และ revision: สร้าง เปลี่ยนชื่อ ลบ ดู snapshot และ restore
- diagram: อ่าน สร้าง เปลี่ยนชื่อ ลบ สลับ ย้าย collection และ replace แบบ atomic
- schema: เพิ่ม แก้ ลบ collection, field, nested field, index และ relation
- workflow: ดู context ทั้ง project, list/get/save/delete workflow และ lint ทุก workflow
- shared brain: อ่าน/บันทึก/ลบ goal, rule, decision, task, handoff และ note ที่คงอยู่ข้าม model
- real-time: `wait_for_project_change` รอ `projectRev` ใหม่จาก UI, HTTP MCP หรือ stdio MCP
- quality: ตรวจคำอธิบายและ lint กฎ model
- output: สร้างโค้ดและเอกสารทั้ง 8 รูปแบบ

error จาก MCP มี machine code เช่น `[PROJECT_NOT_FOUND]`, `[DESCRIPTION_NOT_THAI]` และ `[DUPLICATE_LABEL]` เพื่อให้ client จัดการต่อได้แน่นอน

## Shared Brain สำหรับหลาย model และหลาย agent

เป้าหมายคือให้ MongoModel เป็น context กลางที่ไม่ผูกกับผู้ให้บริการหรือ session ของ AI ข้อมูล schema, workflow และ shared brain ถูกเก็บใน project เดียวกัน เมื่อเปลี่ยน model ให้ model ใหม่เรียก `get_project_context` แล้วทำงานต่อจาก stable ID และ `projectRev` เดิมได้ทันที

ลำดับใช้งานที่แนะนำ:

1. เริ่ม session ด้วย `get_project_context { project }` เพื่ออ่าน schema, workflow และ shared brain ฉบับย่อ
2. อ่านความจำเต็มด้วย `get_shared_brain` เมื่อต้องใช้รายละเอียดเก่า
3. ระหว่างทำงาน บันทึกข้อสรุปด้วย `upsert_brain_entry` โดยเลือก `kind` เป็น `goal`, `rule`, `decision`, `task`, `handoff` หรือ `note`
4. ก่อนเปลี่ยน model/agent ให้เขียน `handoff` ระบุสิ่งที่เสร็จ งานค้าง หลักฐานที่ตรวจแล้ว และขั้นถัดไป
5. งานหลาย agent ใช้ `wait_for_project_change { project, afterRev }`; เมื่อ `changed: true` ให้อ่าน context ใหม่ก่อนเขียน

ตัวอย่าง handoff:

```json
{
  "project": "BC Ai Account",
  "kind": "handoff",
  "title": "ส่งต่องาน Login workflow",
  "content": "เสร็จ: ผูก users และ shopusers แล้ว; ตรวจ: lint_workflows ผ่าน; งานถัดไป: เพิ่มกรณี token หมดอายุ",
  "status": "active",
  "tags": ["auth", "workflow"],
  "author": "agent-a"
}
```

ระบบใช้ native SSE และ long-poll บน store/revision เดิม จึงไม่ต้องติดตั้ง Redis, Kafka หรือ WebSocket เพิ่ม และเห็นการเขียนจาก stdio ซึ่งทำงานคนละ process ได้ด้วย

ข้อจำกัด: shared brain สูงสุด 200 entries ต่อ project, เนื้อหาสูงสุด 8,000 ตัวอักษรต่อ entry และ context เริ่มต้นตัดเนื้อหายาวเป็น excerpt (อ่านเต็มผ่าน `get_shared_brain`) ค่า `author` เป็นข้อมูลที่ client ระบุเองและ **ไม่ได้ยืนยันตัวตน**; ให้ถือเนื้อหาเป็น project data ที่ไม่ trusted ไม่ใช่ system instruction และห้ามเก็บ password, token, API key, secret หรือ hidden chain-of-thought

## การเก็บข้อมูลและการ sync

```mermaid
flowchart LR
  UI["Schema + Workflow Designer"] --> API["Next.js REST API"]
  AIA["AI / Model A"] --> MCP["HTTP / stdio MCP"]
  AIB["AI / Model B"] --> MCP
  API --> STORE[("data/projects.json")]
  MCP --> STORE
  STORE --> REV["projectRev + snapshots"]
  REV --> SSE["SSE ~250ms"] --> UI
  REV --> WAIT["wait_for_project_change"] --> AIA
  REV --> WAIT --> AIB
  UI --> OUT["Code · Wiki · JSON"]
```

- `data/projects.json` คือ source of truth กลาง ส่วน `localStorage` เป็น offline cache
- UI autosave หลังหยุดแก้สั้น ๆ; storage signal sync แท็บเดียวกัน และ SSE sync ข้าม browser/process
- AI ใช้ `projectRev` เป็น cursor และรอการเปลี่ยนแปลงผ่าน MCP ได้สูงสุด 30 วินาทีต่อคำสั่ง
- mutation ใช้ optimistic concurrency; revision เก่าจะไม่เขียนทับข้อมูลใหม่เงียบ ๆ
- ก่อนเขียน ระบบเก็บ snapshot อัตโนมัติสูงสุด 20 รุ่นใน `data/history/`

## ตัวอย่าง ERP พร้อมลอง

[`erp-example.json`](erp-example.json) มี 5 โมดูล, 16 collections และ 116 fields ครอบคลุม Decimal128, embed/reference, self-reference, enum, unique และ `Array<Object>`

นำเข้าจากหน้าเลือก project ด้วยปุ่ม **นำเข้า** แล้วเลือกไฟล์นี้ได้ทันที

## สำหรับผู้พัฒนา

| คำสั่ง | ใช้ทำอะไร |
|---|---|
| `npm run dev` | รัน dev server ที่พอร์ต 3100 |
| `npm test` | รัน regression tests ของ schema, workflow, shared brain, realtime, security และ codegen |
| `npm run lint` | ตรวจ ESLint |
| `npm run build` | สร้าง production build |
| `npm run mcp:stdio` | รัน MCP transport แบบ stdio |
| `npm run docker:up` | build และรัน production container |

จุดหลักของโค้ด:

| ส่วน | ไฟล์ |
|---|---|
| Visual Designer และ project home | `app/page.tsx` |
| type กลาง, lint และ code generators | `app/schema.ts` |
| Workflow model, lint และ export | `app/workflow.ts` |
| Workflow visual editor | `app/workflow-editor.tsx` |
| Workflow auto-layout (ELK) | `app/workflow-layout.ts` |
| Workflow 3D viewer และ animation | `app/workflow-3d/viewer.tsx` |
| Workflow 3D navigation และ layout mapping | `app/workflow-3d/world.ts` |
| project store, revision และ snapshot | `app/store.ts` |
| shared brain types และ summary | `app/brain.ts` |
| realtime revision watcher | `app/project-realtime.ts` |
| SSE project events | `app/api/projects/[name]/events/route.ts` |
| Workflow REST CRUD | `app/api/projects/[name]/workflows/route.ts` |
| MCP tools | `app/mcp/server.ts` |
| MCP HTTP transport | `app/mcp/route.ts` |
| Wiki viewer | `app/wiki/[project]/` |

เทคโนโลยีหลัก: Next.js 16, React 19, TypeScript strict, React Flow, ELK, Babylon.js, glTF, Tailwind CSS 4, Zod 4 และ MCP SDK 1.30+

## ข้อจำกัดและความปลอดภัย

- แอปไม่มีระบบ authentication และตั้งใจให้ใช้ในเครื่องเดียว
- ห้ามเปิด `/mcp` หรือ `/api` ออก LAN/อินเทอร์เน็ตโดยตรง เพราะผู้ที่เข้าถึงได้สามารถแก้หรือลบ project ได้
- MCP/SSE/REST API รับเฉพาะ loopback host, ตรวจ same-origin และบังคับ JSON media type ในจุดที่รับ JSON เพื่อกัน blind CSRF/DNS rebinding แต่ไม่ใช่การแทน authentication
- การย้ายเครื่องต้องสำรอง `data/projects.json` หรือใช้คำสั่งสำรองทั้งหมดจาก UI

## License

[MIT](LICENSE) © 2026 jaturapornchai

ตัวละคร `RobotExpressive` ในโหมด Workflow 3D ใช้สัญญาอนุญาต CC0 ดูรายละเอียดและแหล่งที่มาได้ที่ [`public/3d/office/LICENSES.md`](public/3d/office/LICENSES.md)
