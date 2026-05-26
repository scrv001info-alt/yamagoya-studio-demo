import React from 'react';

const equipmentData = {
  "Microphones (マイクロフォン)": [
    "Neumann: U87Ai (1), U47fet (1), KM184 (2)",
    "AKG: C414EB (1), C414U-BLS (2), C452EB (1), D12 (1)",
    "Soundelux: U99 (1) ※U67系",
    "Stam Audio: SA-47 MK3 (1) ※U47 clone",
    "Austrian Audio: OC16 (1)",
    "Audio-Technica: AE2500 (1)",
    "Sennheiser: MD421-II (1), e906 (1)",
    "Shure: SM7B (1), SM57 (2), Beta57 (1), Beta58 (1), 545SD (1)"
  ],
  "Mic Preamps / Channel Strips": [
    "Baku Pro Audio: BCA73+ (Dual) (1) ※Neve1073 clone, BCA75 (500) (1) ※American",
    "Focusrite: ISA110LE (2)",
    "Amek: 9098EQ (2), 9098DMA (1)",
    "SSL: BIG SIX (4ch) (1)",
    "Chandler Limited: TG2-500 (1)",
    "IGS Audio: Pure Tube Channnel (1)",
    "Cranbourne Audio: Camden500 (2)",
    "OZ Design: Tube Microphone Amplifier -Platform- (1)"
  ],
  "Equalizers": [
    "Dangerous: BAX EQ (1)",
    "Chandler Limited: TG12345 MKIV (500) (1)",
    "LANG: PEQ-2 (1)",
    "Heritage Audio: Motorcity Equalizer (2)"
  ],
  "Compressors / Dynamics": [
    "Shinya's Studio: Vari-Nu (1) ※Varimu",
    "Empirical Labs: PUMP (500) (2) ※VCA",
    "Amek: 9098CL (1) ※VCA",
    "Warm Audio: WA76 mod. (1) ※FET",
    "OZ Design: Dual FET Compressor -CaplawBall- (1) ※FET",
    "Empress Effects: ECM519 (500) (1) ※FET",
    "Avalon Design: Vt747sp (1) ※OPT",
    "dbx: 520 (1) ※De-esser",
    "Elysia: Nvelope (1) ※Envelope Shaper",
    "Drawmer: DS201 (1) ※Gate"
  ],
  "Effects": [
    "Sony: MU-R201 (1) ※Reverb",
    "Meris: CXM1978 (1) ※Reverb",
    "Roland: SDD-320 Dimension D (1) ※Chorus"
  ],
  "DI / Reamp": [
    "Pueblo Audio: Songbird (1), OLLA DIT-1 (1) ※Tube",
    "Avalon Design: U5 (1)",
    "Countryman: TYPE85 (1)",
    "Radial: J48 (1), Reamp JCR (1)",
    "BOSS: DI-1 (1)",
    "Original: Motown Passive DI (1)"
  ],
  "Guitar & Bass Amps": [
    "Guitar Amp: Fender Bassman '68 (1), Matchless DC-30 (1), VOX AC-30TBX (1・メンテ中), Hiwatt Little P Rig (CP103 type) (1)",
    "Bass Amp: Ampeg V4-B (70s) (1), Ampeg B-15R (1), Sunn Concert Bass (70s) (1), Phil Jones Bass M-500 (1)"
  ],
  "Headphones": [
    "Verum Audio: Verum1 (1)",
    "Sony: MDR-CD900ST (1), MDR-7506 (1)",
    "Victor: HA-MX100V (2)",
    "Yamaha: HPH-MT8 (1)",
    "AKG: K240 Studio (1)"
  ],
  "DAW & Audio Interface": [
    "I/O: Avid HD i/o, Avid HD Omni (with HDX Card)",
    "DAW: Pro Tools Ultimate"
  ],
  "Monitoring & Others": [
    "Monitor Controller: SSL BIG SIX",
    "Monitors: Tannoy SGM10B (10インチ), Victor Wood Cone (3.5インチ), Logicool Z120BW, Auratone 5C Active (Mono)",
    "Others: Apogee BIG BEN, OZ design (Phantom Power, Cue Box, Talkback System)"
  ]
};

const Equipment = () => {
  return (
    <div className="animate-fade-in section">
      <div className="container">
        <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>機材・環境</h1>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '3rem' }}>
          妥協のない音作りのために厳選された、ハイエンドなアナログ機材と最新のデジタル環境。
        </p>

        <div style={{ height: '300px', borderRadius: '8px', backgroundImage: 'url("/images/equipment_bg.png")', backgroundSize: 'cover', backgroundPosition: 'center', marginBottom: '4rem', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}></div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
          {Object.entries(equipmentData).map(([category, items]) => (
            <div key={category} className="card" style={{ padding: '1.5rem 2rem' }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                {category}
              </h2>
              <ul style={{ listStyleType: 'none', color: 'var(--text-secondary)' }}>
                {items.map((item, index) => {
                  const [name, desc] = item.split(': ');
                  return (
                    <li key={index} style={{ marginBottom: '0.5rem', display: 'flex', flexWrap: 'wrap' }}>
                      <span style={{ fontWeight: 'bold', color: 'var(--text-primary)', width: '200px', flexShrink: 0 }}>{name}</span>
                      <span style={{ flex: 1 }}>{desc}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Equipment;
