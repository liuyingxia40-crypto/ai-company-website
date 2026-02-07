import React, { useState } from 'react';

function App() {
  const Navbar = () => {
    return (
      <nav style={{ 
        position: 'fixed', 
        top: 0, 
        width: '100%', 
        backgroundColor: '#fff', 
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)', 
        zIndex: 1000,
        padding: '15px 50px' 
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* 公司 Logo/名称：AI科技感字体，蓝色主色调 */}
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#007bff' }}>
            智联AI | SmartAI
          </div>
          {/* 导航菜单：横向排列 */}
          <ul style={{ display: 'flex', gap: '30px', fontSize: '16px' }}>
            <li><a href="#home">首页</a></li>
            <li><a href="#products">产品服务</a></li>
            <li><a href="#about">关于我们</a></li>
            <li><a href="#contact">联系我们</a></li>
          </ul>
        </div>
      </nav>
    );
  };

  const Banner = () => {
    return (
      <section id="home" style={{ 
        height: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #e0f7fa 0%, #0288d1 100%)',
        color: '#fff',
        padding: '0 50px',
        marginTop: '70px' 
      }}>
        <div style={{ textAlign: 'center', maxWidth: '800px' }}>
          {/* 主标题 */}
          <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>
            智能驱动未来 · AI赋能企业
          </h1>
          {/* 副标题 */}
          <p style={{ fontSize: '18px', marginBottom: '40px', lineHeight: '1.6' }}>
            我们提供定制化AI解决方案，涵盖智能客服、数据分析、图像识别等核心能力，
            助力企业降本增效，实现数字化转型。
          </p>
          {/* 按钮：咨询按钮 */}
          <button style={{ 
            padding: '12px 30px', 
            fontSize: '16px', 
            backgroundColor: '#fff', 
            color: '#007bff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.target.style.backgroundColor = '#0056b3';
            e.target.style.color = '#fff';
          }}
          onMouseOut={(e) => {
            e.target.style.backgroundColor = '#fff';
            e.target.style.color = '#007bff';
          }}>
            立即咨询
          </button>
        </div>
      </section>
    );
  };

  const Products = () => {
    const productList = [
      {
        title: '智能客服AI',
        desc: '7×24小时自动应答，支持语音/文字交互，降低人工成本80%',
        icon: '🤖' // 用emoji代替图标，新手易实现
      },
      {
        title: '大数据分析AI',
        desc: '自动挖掘数据规律，生成可视化报告，辅助企业决策',
        icon: '📊'
      },
      {
        title: '图像识别AI',
        desc: '高精度识别图片内容，支持人脸识别、物体检测、OCR文字提取',
        icon: '🖼️'
      },
      {
        title: '语音合成/识别',
        desc: '自然语音生成，实时语音转文字，适配客服、会议等场景',
        icon: '🎙️'
      }
    ];

    return (
      <section id="products" style={{ 
        padding: '80px 50px', 
        backgroundColor: '#fff',
        textAlign: 'center'
      }}>
        {/* 板块标题 */}
        <h2 style={{ fontSize: '32px', marginBottom: '50px', color: '#333' }}>
          核心产品与服务
        </h2>
        {/* 产品卡片容器：网格布局，适配不同屏幕 */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '30px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {/* 遍历产品列表，生成卡片 */}
          {productList.map((product, index) => (
            <div 
              key={index} // React列表必须加key
              style={{ 
                padding: '30px', 
                backgroundColor: '#f8f9fa',
                borderRadius: '10px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                transition: 'transform 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-5px)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
              }}
            >
              {/* 产品图标 */}
              <div style={{ fontSize: '48px', marginBottom: '20px' }}>
                {product.icon}
              </div>
              {/* 产品标题 */}
              <h3 style={{ fontSize: '20px', marginBottom: '15px', color: '#007bff' }}>
                {product.title}
              </h3>
              {/* 产品描述 */}
              <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.5' }}>
                {product.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    );
  };

  const About = () => {
    return (
      <section id="about" style={{ 
        padding: '80px 50px', 
        backgroundColor: '#e0f7fa',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '32px', marginBottom: '30px', color: '#333' }}>
          关于我们
        </h2>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.8', marginBottom: '20px' }}>
            智联AI成立于2020年，是一家专注于企业级AI解决方案的高科技公司。
            我们的核心团队来自清华、北大等顶尖高校，拥有10年以上AI研发经验，
            已为超过500家企业提供智能解决方案，覆盖金融、零售、制造等多个行业。
          </p>
          <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.8' }}>
            使命：用AI技术简化企业运营，创造更大商业价值。<br/>
            愿景：成为国内领先的企业AI服务提供商。
          </p>
        </div>
      </section>
    );
  };

  const Footer = () => {
    return (
      <footer id="contact" style={{ 
        padding: '50px', 
        backgroundColor: '#333',
        color: '#fff',
        textAlign: 'center'
      }}>
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ fontSize: '20px', marginBottom: '15px' }}>联系我们</h3>
          <p>电话：400-123-4567</p>
          <p>邮箱：contact@smartai.com</p>
          <p>地址：北京市海淀区中关村AI产业园A座10层</p>
        </div>
        <div style={{ fontSize: '14px', color: '#999' }}>
          © 2026 智联AI All Rights Reserved. 京ICP备12345678号
        </div>
      </footer>
    );
  };

  return (
    <div className="App">
      {/* 导航栏 */}
      <Navbar />
      {/* 首页Banner */}
      <Banner />
      {/* 产品服务 */}
      <Products />
      {/* 关于我们 */}
      <About />
      {/* 底部 */}
      <Footer />
    </div>
  );
}

export default App;