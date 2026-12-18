export type Language = 'th' | 'en'

export interface Translations {
  nav: { signUp: string; login: string; contactUs: string; privacy: string }
  hero: { badge: string; headline: string; headlineAccent: string; description: string; ctaLogin: string; ctaSignUp: string }
  painPoints: {
    heading: string
    headingAccent: string
    subtitle: string
    items: { title: string; desc: string }[]
  }
  howWeSolve: {
    heading: string
    headingAccent: string
    subtitle: string
    items: { title: string; desc: string }[]
  }
  pricing: {
    heading: string
    headingAccent: string
    subtitle: string
    tiers: { name: string; users: string; price: string; period: string; priceLabel?: string; desc: string; featured?: boolean }[]
    note: string
    ctaButton: string
  }
  footer: {
    description: string
    linksTitle: string
    links: string[]
    legalLinks: { privacy: string; terms: string }
    contactTitle: string
    copyright: string
  }
  privacy: {
    title: string
    intro: string
    sections: {
      heading: string
      intro?: string
      items?: { label: string; text?: string }[]
      text?: string
      contact?: { company: string; address: string; email: string; phone: string }
    }[]
  }
  terms: {
    title: string
    intro: string
    sections: {
      heading: string
      intro?: string
      items?: { label: string; text?: string }[]
      text?: string
      contact?: { company: string; address: string; email: string; phone: string }
    }[]
  }
  contactUs: {
    title: string
    subtitle: string
    form: {
      nameLabel: string
      namePlaceholder: string
      phoneLabel: string
      phonePlaceholder: string
      emailLabel: string
      emailPlaceholder: string
      topicLabel: string
      topicPlaceholder: string
      topics: string[]
      messageLabel: string
      messagePlaceholder: string
      submit: string
      submitting: string
      success: string
      error: string
      errorVerification: string
    }
  }
  comingSoon: { badge: string; title: string; subtitle: string; backHome: string }
  signup: {
    title: string
    subtitle: string
    form: {
      emailLabel: string
      emailPlaceholder: string
      firstNameLabel: string
      firstNamePlaceholder: string
      lastNameLabel: string
      lastNamePlaceholder: string
      phoneLabel: string
      phonePlaceholder: string
      submit: string
      submitting: string
      success: string
      error: string
      errorVerification: string
    }
  }
}

export const translations: Record<Language, Translations> = {
  th: {
    nav: {
      signUp: 'สมัครใช้บริการ',
      login: 'เข้าสู่ระบบ',
      contactUs: 'ติดต่อเรา',
      privacy: 'ความเป็นส่วนตัว',
    },
    hero: {
      badge: 'Wifi Hotspot & Access Management',
      headline: 'เลิกแชร์รหัส Wifi ทั้งบ้านทั้งออฟฟิศ',
      headlineAccent: 'ให้ทุกคน Login ด้วยตัวเอง',
      description:
        'Please Access คือระบบจัดการ wifi hotspot ที่ให้ผู้ใช้แต่ละคน login เข้าใช้งานด้วยบัญชีของตัวเอง ตรวจสอบย้อนหลังได้ว่าใครใช้งานเมื่อไหร่ และตัดสิทธิ์คนที่ไม่ควรใช้ได้ทันที',
      ctaLogin: 'เข้าสู่ระบบ',
      ctaSignUp: 'สมัครใช้บริการ',
    },
    painPoints: {
      heading: 'ทำไมต้อง',
      headingAccent: ' Please Access',
      subtitle: 'ปัญหาที่คนทั่วไปเจอกับ wifi แบบแชร์รหัสเดียวกันทั้งบ้าน ทั้งออฟฟิศ',
      items: [
        {
          title: 'Password เดียว ใช้กันทั้งบ้านทั้งองค์กร',
          desc: 'การใช้ wifi ภายในองค์กรหรือในบ้าน ยังเป็นแบบแชร์ password เดียวให้ทุกคนใช้ร่วมกัน ไม่มีการแยกบัญชีผู้ใช้',
        },
        {
          title: 'ตรวจสอบไม่ได้ว่าใคร login เข้าใช้งานบ้าง',
          desc: 'เมื่อ password ถูกแชร์กันทั้งหมด ก็ไม่มีทางรู้เลยว่าใครคือคนที่กำลังใช้งาน wifi อยู่จริง ๆ ในแต่ละครั้ง',
        },
        {
          title: 'พนักงานลาออกแล้วแต่ยังใช้ wifi ได้อยู่',
          desc: 'เพราะ password เป็นแบบแชร์ ใช้กันหลายคน ต่อให้พนักงานลาออกไปแล้ว ก็ยังจำรหัสเดิมไปใช้ต่อได้เรื่อย ๆ',
        },
        {
          title: 'Audit การใช้งานไม่ได้เลย',
          desc: 'ไม่สามารถตรวจสอบได้ว่าใครใช้ wifi อยู่บ้าง เข้าเว็บอะไร เมื่อไหร่ หรือใครใช้ bandwidth ไปเท่าไหร่',
        },
      ],
    },
    howWeSolve: {
      heading: 'เราแก้ปัญหา',
      headingAccent: 'อย่างไร',
      subtitle: 'Please Access จัดการเรื่อง hotspot user ให้ทั้งหมด คุณแค่ตั้งค่า router ครั้งเดียว',
      items: [
        {
          title: 'ตั้งค่า router ครั้งเดียว ให้เราดูแลผู้ใช้ต่อ',
          desc: 'router ภายในบ้าน/องค์กรต้องรองรับการทำ wifi hotspot และ external radius เพื่อเชื่อมต่อกับ Please Access จากนั้นเราจะเป็นคนจัดการเรื่อง hotspot user ให้ทั้งหมด ผู้ใช้แต่ละคน login ด้วยบัญชีของตัวเอง ไม่ต้องแชร์ password กันอีกต่อไป',
        },
        {
          title: 'เก็บ network traffic log รองรับกฎหมาย',
          desc: 'หากต้องการให้ช่วยเก็บ network traffic log เพื่อให้รองรับ พ.ร.บ. การกระทำความผิดเกี่ยวกับคอมพิวเตอร์ Please Access ก็รองรับตรงส่วนนี้ให้ด้วยเช่นกัน',
        },
      ],
    },
    pricing: {
      heading: 'คิดค่าบริการ',
      headingAccent: 'อย่างไร',
      subtitle: 'เลือกแพ็กเกจที่เหมาะกับขนาดการใช้งานของคุณ',
      tiers: [
        { name: 'HOME', users: 'ไม่เกิน 10 user', price: '100', period: 'บาท/เดือน', desc: 'สำหรับผู้ใช้ทั่วไปในบ้าน' },
        { name: 'SME', users: 'ไม่เกิน 30 user', price: '300', period: 'บาท/เดือน', desc: 'สำหรับออฟฟิศ/ธุรกิจขนาดเล็ก', featured: true },
        { name: 'ENTERPRISE', users: 'ไม่จำกัด user', price: '', period: '', priceLabel: 'ติดต่อเราเพื่อขอราคา', desc: 'เช่น โรงแรม รีสอร์ต ที่มี wifi ให้ลูกค้า/แขกใช้บริการ' },
      ],
      note: 'ราคาดังกล่าวเป็นราคาเริ่มต้น หากต้องการรายละเอียดเพิ่มเติมติดต่อเราได้เลย',
      ctaButton: 'ติดต่อเราเพื่อสมัครใช้บริการ',
    },
    footer: {
      description: 'ระบบจัดการ wifi hotspot — ให้ผู้ใช้แต่ละคน login ด้วยบัญชีของตัวเอง ตรวจสอบย้อนหลังได้ทุกการใช้งาน',
      linksTitle: 'ลิงก์',
      links: ['ทำไมต้อง Please Access', 'เราแก้ปัญหาอย่างไร', 'ค่าบริการ'],
      legalLinks: { privacy: 'นโยบายความเป็นส่วนตัว', terms: 'ข้อกำหนดการใช้งาน' },
      contactTitle: 'ติดต่อเรา',
      copyright: 'Please Access — A Dev Hub Product',
    },
    privacy: {
      title: '🛡️ นโยบายความเป็นส่วนตัว',
      intro: 'Please Access ให้ความสำคัญสูงสุดกับความเป็นส่วนตัวและความปลอดภัยของข้อมูลผู้ใช้งาน นโยบายนี้อธิบายวิธีที่เราเก็บรวบรวม ใช้ และปกป้องข้อมูลของคุณ',
      sections: [
        {
          heading: '1. ข้อมูลที่เราเก็บรวบรวม',
          items: [
            { label: 'ข้อมูลผู้ดูแลระบบ/องค์กร', text: 'ชื่อองค์กร ที่อยู่ อีเมล และเบอร์โทรศัพท์ที่ให้ไว้เมื่อสมัครใช้บริการ' },
            { label: 'ข้อมูลผู้ใช้งาน hotspot', text: 'ชื่อผู้ใช้/บัญชีที่ใช้ login เข้า wifi และเวลาที่เข้าใช้งานแต่ละครั้ง' },
            { label: 'Network traffic log', text: 'สำหรับองค์กรที่เปิดใช้งานฟีเจอร์นี้ เพื่อให้รองรับ พ.ร.บ. การกระทำความผิดเกี่ยวกับคอมพิวเตอร์' },
            { label: 'Log การใช้งานระบบ', text: 'IP address เวลาเข้าใช้งาน และ API request logs เพื่อความปลอดภัยและการ debug' },
          ],
        },
        {
          heading: '2. วัตถุประสงค์การใช้ข้อมูล',
          intro: 'เราใช้ข้อมูลของคุณเพื่อ:',
          items: [
            { label: 'ให้บริการจัดการ wifi hotspot และยืนยันตัวตนผู้ใช้งาน' },
            { label: 'ออกใบแจ้งหนี้ค่าบริการรายเดือน' },
            { label: 'จัดเก็บ network traffic log ตามที่กฎหมายกำหนด (เฉพาะองค์กรที่เปิดใช้งาน)' },
            { label: 'แจ้งเตือนและแก้ไขปัญหาที่เกิดขึ้นกับบัญชีหรือการใช้งาน' },
            { label: 'ปรับปรุงและพัฒนาระบบให้ดีขึ้น' },
          ],
        },
        {
          heading: '3. การเปิดเผยข้อมูลแก่บุคคลที่สาม',
          items: [
            { label: 'เราจะไม่ขายหรือให้เช่าข้อมูลของผู้ใช้งานแก่บุคคลภายนอก' },
            { label: 'เราอาจเปิดเผยข้อมูล', text: 'เมื่อกฎหมายกำหนดหรือได้รับคำสั่งจากหน่วยงานที่มีอำนาจ เช่น กรณี network traffic log ตาม พ.ร.บ. คอมพิวเตอร์' },
          ],
        },
        {
          heading: '4. ความปลอดภัยของข้อมูล',
          items: [
            { label: 'ข้อมูล credential ทั้งหมดถูกเข้ารหัสก่อนจัดเก็บ', text: 'และไม่เคยถูกบันทึกในรูปแบบ plain text' },
            { label: 'การสื่อสารทั้งหมดใช้ HTTPS / TLS เต็มรูปแบบ' },
            { label: 'ระบบมีการตรวจสอบสิทธิ์ผ่าน JWT', text: 'และ role-based access control' },
            { label: 'เราทำ audit log ทุก action ที่สำคัญ', text: 'เพื่อความโปร่งใส' },
          ],
        },
        {
          heading: '5. สิทธิ์ของผู้ใช้งาน',
          intro: 'ผู้ใช้งานมีสิทธิ์:',
          items: [
            { label: 'ขอดู แก้ไข หรือลบข้อมูลส่วนตัวของตนได้ตลอดเวลา' },
            { label: 'ยกเลิกบริการได้ตลอดเวลา', text: 'ข้อมูลจะถูกลบออกจากระบบภายใน 30 วันหลังจากยกเลิก' },
          ],
        },
        {
          heading: '6. การอัปเดตนโยบาย',
          text: 'เราอาจอัปเดตนโยบายนี้เป็นครั้งคราว เวอร์ชันล่าสุดจะอยู่บนเว็บไซต์ของเราเสมอ',
        },
        {
          heading: '7. ติดต่อเรา',
          intro: 'หากมีคำถามเกี่ยวกับนโยบายนี้ กรุณาติดต่อเรา:',
          contact: { company: 'Dev Hub Co., Ltd.', address: '55 Sutthisan Winitchai Road, Din Daeng, Bangkok 10400, Thailand', email: 'contact@dev-hubs.com', phone: '66(0) 94-249-4880' },
        },
      ],
    },
    terms: {
      title: '📋 ข้อกำหนดการใช้งาน',
      intro: 'กรุณาอ่านข้อกำหนดนี้อย่างละเอียดก่อนใช้บริการ Please Access การใช้บริการของเราถือว่าคุณยอมรับข้อกำหนดทั้งหมดนี้',
      sections: [
        {
          heading: '1. บริการของเรา',
          items: [
            { label: 'Please Access ให้บริการจัดการ wifi hotspot และ captive portal', text: 'โดยทำหน้าที่ยืนยันตัวตนผู้ใช้งานแต่ละคนก่อนเข้าใช้งานเครือข่าย wifi' },
            { label: 'ลูกค้าเป็นผู้รับผิดชอบอุปกรณ์ router', text: 'ที่ต้องรองรับการทำ wifi hotspot และ external radius เพื่อเชื่อมต่อกับระบบของเรา' },
          ],
        },
        {
          heading: '2. การใช้งานที่ได้รับอนุญาต',
          items: [
            { label: 'บริการนี้ให้ใช้เพื่อบริหารจัดการ wifi ขององค์กรหรือที่พักอาศัยเท่านั้น', text: 'และต้องไม่ขัดต่อกฎหมายหรือศีลธรรมอันดีงาม' },
          ],
        },
        {
          heading: '3. ค่าบริการและการชำระเงิน',
          items: [
            { label: 'ค่าบริการคิดตามแพ็กเกจที่เลือก (HOME / SME / ENTERPRISE)', text: 'เรียกเก็บเป็นรายเดือน' },
          ],
        },
        {
          heading: '4. ข้อจำกัดความรับผิดชอบ',
          items: [
            { label: 'เราไม่รับผิดชอบต่อความเสียหาย', text: 'ที่เกิดจากอุปกรณ์ router ของลูกค้าเองหรือเครือข่ายอินเทอร์เน็ตต้นทาง' },
          ],
        },
        {
          heading: '5. การยกเลิกบริการ',
          text: 'ลูกค้าสามารถยกเลิกบริการได้ตลอดเวลาโดยแจ้งล่วงหน้าตามที่ระบุในสัญญา',
        },
        {
          heading: '6. ติดต่อเรา',
          intro: 'หากมีคำถามเกี่ยวกับข้อกำหนดนี้ กรุณาติดต่อเรา:',
          contact: { company: 'Dev Hub Co., Ltd.', address: '55 Sutthisan Winitchai Road, Din Daeng, Bangkok 10400, Thailand', email: 'contact@dev-hubs.com', phone: '66(0) 94-249-4880' },
        },
      ],
    },
    contactUs: {
      title: 'ติดต่อเรา',
      subtitle: 'สนใจใช้บริการ Please Access หรือมีคำถาม ส่งข้อความถึงเราได้เลย',
      form: {
        nameLabel: 'ชื่อ',
        namePlaceholder: 'ชื่อ-นามสกุล',
        phoneLabel: 'เบอร์โทรศัพท์',
        phonePlaceholder: '08x-xxx-xxxx',
        emailLabel: 'อีเมล',
        emailPlaceholder: 'you@example.com',
        topicLabel: 'หัวข้อ',
        topicPlaceholder: 'เลือกหัวข้อ',
        topics: ['สนใจสมัครใช้บริการ', 'สอบถามราคา', 'สอบถามการใช้งาน', 'แจ้งปัญหา', 'อื่น ๆ'],
        messageLabel: 'ข้อความ',
        messagePlaceholder: 'รายละเอียดที่ต้องการติดต่อ',
        submit: 'ส่งข้อความ',
        submitting: 'กำลังส่ง...',
        success: 'ส่งข้อความเรียบร้อยแล้ว เราจะติดต่อกลับโดยเร็วที่สุด',
        error: 'เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง',
        errorVerification: 'ยืนยันตัวตนไม่สำเร็จ กรุณาลองใหม่อีกครั้ง',
      },
    },
    comingSoon: {
      badge: 'เร็ว ๆ นี้',
      title: 'หน้าสมัครใช้บริการกำลังจะมา',
      subtitle: 'ตอนนี้ยังสมัครใช้บริการผ่านหน้าเว็บไม่ได้ ระหว่างนี้ติดต่อทีมงานของเราได้โดยตรง',
      backHome: 'กลับหน้าแรก',
    },
    signup: {
      title: 'สมัครใช้บริการ',
      subtitle: 'กรอกข้อมูลเพื่อสมัครใช้บริการ ทีมงานจะส่งลิงก์สำหรับตั้งค่าบัญชีไปทางอีเมลที่ระบุ',
      form: {
        emailLabel: 'Email',
        emailPlaceholder: 'you@example.com',
        firstNameLabel: 'ชื่อ',
        firstNamePlaceholder: 'ชื่อจริง',
        lastNameLabel: 'นามสกุล',
        lastNamePlaceholder: 'นามสกุล',
        phoneLabel: 'เบอร์โทร',
        phonePlaceholder: 'เบอร์โทรศัพท์',
        submit: 'สมัครใช้บริการ',
        submitting: 'กำลังส่งคำขอ...',
        success: 'ส่งคำขอสมัครใช้บริการเรียบร้อยแล้ว กรุณาตรวจสอบอีเมลของคุณ',
        error: 'เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง',
        errorVerification: 'ยืนยันตัวตนไม่สำเร็จ กรุณาลองใหม่อีกครั้ง',
      },
    },
  },
  en: {
    nav: {
      signUp: 'Sign Up',
      login: 'Log In',
      contactUs: 'Contact Us',
      privacy: 'Privacy',
    },
    hero: {
      badge: 'Wifi Hotspot & Access Management',
      headline: 'Stop sharing one wifi password',
      headlineAccent: 'for the whole house or office',
      description:
        'Please Access is a wifi hotspot management system that gives every user their own login. See exactly who used your network and when, and revoke access instantly for anyone who shouldn\'t have it anymore.',
      ctaLogin: 'Log In',
      ctaSignUp: 'Sign Up',
    },
    painPoints: {
      heading: 'Why',
      headingAccent: ' Please Access',
      subtitle: 'The problems everyone runs into with a single shared wifi password',
      items: [
        {
          title: 'One password shared by the whole house or company',
          desc: 'Wifi at home or in the office is usually one shared password for everyone — there\'s no per-user account at all.',
        },
        {
          title: 'No way to tell who actually logged in',
          desc: 'Once the password is shared, there\'s no way to know who is really using the network at any given time.',
        },
        {
          title: 'Ex-employees can still get online',
          desc: 'Because the password is shared, a former employee who still remembers it can keep connecting indefinitely.',
        },
        {
          title: 'No usage auditing at all',
          desc: 'You can\'t see who\'s using the wifi, what sites they visit, when, or how much bandwidth each person is using.',
        },
      ],
    },
    howWeSolve: {
      heading: 'How we',
      headingAccent: ' solve it',
      subtitle: 'Please Access manages every hotspot user for you — you only configure your router once',
      items: [
        {
          title: 'Configure your router once, we manage the users',
          desc: 'Your router needs to support wifi hotspot mode and external RADIUS to connect to Please Access. From there, we handle every hotspot user — each person logs in with their own account, no more shared passwords.',
        },
        {
          title: 'Network traffic log for legal compliance',
          desc: 'If you need network traffic logs to comply with Thailand\'s Computer Crime Act, Please Access supports that too.',
        },
      ],
    },
    pricing: {
      heading: 'How we',
      headingAccent: ' charge',
      subtitle: 'Pick the plan that fits how many users you have',
      tiers: [
        { name: 'HOME', users: 'Up to 10 users', price: '100', period: 'THB/month', desc: 'For everyday home users' },
        { name: 'SME', users: 'Up to 30 users', price: '300', period: 'THB/month', desc: 'For small offices and businesses', featured: true },
        { name: 'ENTERPRISE', users: 'Unlimited users', price: '', period: '', priceLabel: 'Contact us for pricing', desc: 'For hotels, resorts, and guest wifi' },
      ],
      note: 'Starting prices shown above — contact us for full details.',
      ctaButton: 'Contact us to sign up',
    },
    footer: {
      description: 'Wifi hotspot management — every user logs in with their own account, every session is auditable.',
      linksTitle: 'Links',
      links: ['Why Please Access', 'How we solve it', 'Pricing'],
      legalLinks: { privacy: 'Privacy Policy', terms: 'Terms & Conditions' },
      contactTitle: 'Contact Us',
      copyright: 'Please Access — A Dev Hub Product',
    },
    privacy: {
      title: '🛡️ Privacy Policy',
      intro: 'Please Access takes the privacy and security of our users\' data seriously. This policy explains how we collect, use, and protect your information.',
      sections: [
        {
          heading: '1. Information We Collect',
          items: [
            { label: 'Admin/organization information:', text: 'organization name, address, email, and phone number provided at sign-up' },
            { label: 'Hotspot user information:', text: 'the login account used to access wifi, and the time of each session' },
            { label: 'Network traffic logs:', text: 'for organizations with this feature enabled, to comply with Thailand\'s Computer Crime Act' },
            { label: 'System usage logs:', text: 'IP address, access times, and API request logs for security and debugging' },
          ],
        },
        {
          heading: '2. How We Use Your Information',
          intro: 'We use your information to:',
          items: [
            { label: 'Provide wifi hotspot management and user authentication' },
            { label: 'Issue monthly billing invoices' },
            { label: 'Store network traffic logs as required by law (for organizations with this feature enabled)' },
            { label: 'Notify you of and resolve issues with your account or usage' },
            { label: 'Improve and develop the system' },
          ],
        },
        {
          heading: '3. Disclosure to Third Parties',
          items: [
            { label: 'We never sell or rent user data to third parties.' },
            { label: 'We may disclose information', text: 'when required by law or requested by an authorized government agency, such as network traffic logs under the Computer Crime Act' },
          ],
        },
        {
          heading: '4. Data Security',
          items: [
            { label: 'All credentials are encrypted before storage', text: 'and never recorded in plain text' },
            { label: 'All communication uses full HTTPS / TLS' },
            { label: 'The system authenticates via JWT', text: 'and role-based access control' },
            { label: 'We audit-log every significant action', text: 'for transparency' },
          ],
        },
        {
          heading: '5. Your Rights',
          intro: 'You have the right to:',
          items: [
            { label: 'Request to view, correct, or delete your personal data at any time' },
            { label: 'Cancel the service at any time', text: 'your data will be removed from the system within 30 days of cancellation' },
          ],
        },
        {
          heading: '6. Policy Updates',
          text: 'We may update this policy from time to time. The latest version will always be posted on our website.',
        },
        {
          heading: '7. Contact Us',
          intro: 'Questions about this policy? Contact us:',
          contact: { company: 'Dev Hub Co., Ltd.', address: '55 Sutthisan Winitchai Road, Din Daeng, Bangkok 10400, Thailand', email: 'contact@dev-hubs.com', phone: '66(0) 94-249-4880' },
        },
      ],
    },
    terms: {
      title: '📋 Terms & Conditions',
      intro: 'Please read these terms carefully before using Please Access. By using our service, you agree to all of the terms below.',
      sections: [
        {
          heading: '1. Our Service',
          items: [
            { label: 'Please Access provides wifi hotspot and captive portal management', text: 'authenticating each individual user before they can access the wifi network' },
            { label: 'Customers are responsible for their own router hardware,', text: 'which must support wifi hotspot mode and external RADIUS to connect to our system' },
          ],
        },
        {
          heading: '2. Permitted Use',
          items: [
            { label: 'This service may only be used to manage wifi for your own organization or residence,', text: 'and must not violate any law or public morals' },
          ],
        },
        {
          heading: '3. Fees and Billing',
          items: [
            { label: 'Fees are charged according to the selected plan (HOME / SME / ENTERPRISE)', text: 'billed monthly' },
          ],
        },
        {
          heading: '4. Limitation of Liability',
          items: [
            { label: 'We are not liable for damages', text: 'arising from the customer\'s own router hardware or upstream internet connection' },
          ],
        },
        {
          heading: '5. Cancellation',
          text: 'Customers may cancel the service at any time with notice as specified in the contract.',
        },
        {
          heading: '6. Contact Us',
          intro: 'Questions about these terms? Contact us:',
          contact: { company: 'Dev Hub Co., Ltd.', address: '55 Sutthisan Winitchai Road, Din Daeng, Bangkok 10400, Thailand', email: 'contact@dev-hubs.com', phone: '66(0) 94-249-4880' },
        },
      ],
    },
    contactUs: {
      title: 'Contact Us',
      subtitle: 'Interested in Please Access or have a question? Send us a message.',
      form: {
        nameLabel: 'Name',
        namePlaceholder: 'Full name',
        phoneLabel: 'Phone',
        phonePlaceholder: '08x-xxx-xxxx',
        emailLabel: 'Email',
        emailPlaceholder: 'you@example.com',
        topicLabel: 'Topic',
        topicPlaceholder: 'Select a topic',
        topics: ['Interested in signing up', 'Pricing question', 'Usage question', 'Report an issue', 'Other'],
        messageLabel: 'Message',
        messagePlaceholder: 'Tell us what you need',
        submit: 'Send Message',
        submitting: 'Sending...',
        success: 'Your message has been sent. We\'ll get back to you as soon as possible.',
        error: 'Something went wrong. Please try again.',
        errorVerification: 'Verification failed. Please try again.',
      },
    },
    comingSoon: {
      badge: 'Coming Soon',
      title: 'Self-service sign-up is on its way',
      subtitle: 'Signing up through the website isn\'t available yet — reach out to our team directly in the meantime.',
      backHome: 'Back to Home',
    },
    signup: {
      title: 'Sign Up',
      subtitle: "Fill in your details to sign up. We'll email you a link to set up your account.",
      form: {
        emailLabel: 'Email',
        emailPlaceholder: 'you@example.com',
        firstNameLabel: 'First Name',
        firstNamePlaceholder: 'First name',
        lastNameLabel: 'Last Name',
        lastNamePlaceholder: 'Last name',
        phoneLabel: 'Phone',
        phonePlaceholder: 'Phone number',
        submit: 'Sign Up',
        submitting: 'Submitting...',
        success: "Your sign-up request has been sent. Please check your email.",
        error: 'Something went wrong. Please try again.',
        errorVerification: 'Verification failed. Please try again.',
      },
    },
  },
}
