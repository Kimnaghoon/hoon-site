// 연락처 저장(vCard) · 공유 · 토스트: 메인 페이지와 명함 페이지가 함께 씁니다.
window.Contact = {
  igUrl: h => `https://instagram.com/${h}`,
  pageUrl(site, base) {
    return (site.siteUrl && !site.siteUrl.includes('YOUR-GITHUB-ID')) ? site.siteUrl : base;
  },
  saveVcf(site, pageUrl) {
    const name = site.name || '김낙훈';
    const ig = site.contact?.instagram || 'sos_hoon.coach';
    const vcf = [
      'BEGIN:VCARD', 'VERSION:3.0',
      `N:${name.slice(0, 1)};${name.slice(1)};;;`, `FN:${name}`,
      `ORG:${site.org || '스포츠 컨디셔닝 서폿'}`, `TITLE:${site.title || ''}`,
      `URL:${pageUrl}`, `X-SOCIALPROFILE;type=instagram:${this.igUrl(ig)}`,
      `NOTE:Instagram @${ig} (DM 문의)`,
      'END:VCARD'
    ].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([vcf], { type: 'text/vcard;charset=utf-8' }));
    a.download = `${name}.vcf`;
    document.body.appendChild(a); a.click(); a.remove();
    this.toast('연락처 파일을 저장했어요');
  },
  async share(title, url) {
    try { if (navigator.share) { await navigator.share({ title, url }); return; } } catch (e) { return; }
    try { await navigator.clipboard.writeText(url); this.toast('링크를 복사했어요'); } catch (e) { this.toast(url); }
  },
  toast(msg) {
    let t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 1800);
  }
};
