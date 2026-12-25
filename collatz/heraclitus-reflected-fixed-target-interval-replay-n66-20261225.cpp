#include <bits/stdc++.h>
using namespace std; using U=__uint128_t;
struct H{size_t operator()(U x)const{uint64_t a=(uint64_t)x,b=(uint64_t)(x>>64);a^=b+0x9e3779b97f4a7c15ULL+(a<<6)+(a>>2);a^=a>>30;a*=0xbf58476d1ce4e5b9ULL;a^=a>>27;a*=0x94d049bb133111ebULL;return a^(a>>31);}};
string str(U a){if(!a)return "0";string s;while(a){s+=char('0'+a%10);a/=10;}reverse(s.begin(),s.end());return s;}
int main(int argc,char**argv){
 int n=argc>1?atoi(argv[1]):63,j=argc>2?atoi(argv[2]):n/3;
 assert(0<=j&&j<=31&&n<=75&&n+2*j<=119);
 U p[80]={1},q[80]={1};for(int i=1;i<80;i++){p[i]=p[i-1]*3;q[i]=q[i-1]*2;}
 auto key=[](int a,int b,U d){if(a>b)swap(a,b);return(d<<12)|(a<<6)|b;};
 auto step=[&](int a,int b,U d,int e){int f=e^(int)(d&1);a+=e;b+=f;return key(a,b,(p[e+f]*d+e*p[b]+f*p[a])/2);};
 unordered_map<U,U,H> s,t;s[1<<12]=1;size_t peak=1;
 for(int h=1;h<=n;h++){
  int rem=n-h;U lo[32][32]={},hi[32][32]={};
  for(int a=0;a<=j;a++)for(int b=a;b<=j;b++){
    if(a+rem<j||b+rem<j)continue;int aa=j-a,bb=j-b; U A=p[aa]-q[aa],B=p[bb]-q[bb],mn=A+B,mx=A*q[rem-aa]+B*q[rem-bb],den=p[2*j-a-b];
    if(mn>q[rem])continue;hi[a][b]=p[j]*(q[rem]-mn)/den;lo[a][b]=(mx<q[rem])?(p[j]*(q[rem]-mx)+den-1)/den:0;
  }
  t.clear();t.reserve(s.size()*1.25+16);
  for(auto [x,m]:s){int a=(x>>6)&63,b=x&63;U d=x>>12;
   for(int e=0;e<2;e++){U z=step(a,b,d,e);int aa=(z>>6)&63,bb=z&63;U dd=z>>12;
    if(bb>j||aa+rem<j)continue;if(dd<lo[aa][bb]||dd>hi[aa][bb])continue;
    if(h<n&&aa==bb&&dd==p[aa])continue;
    assert(dd%p[aa]==0);t[z]+=m;
   }
  }
  swap(s,t);peak=max(peak,s.size());if(h%5==0||h==n)cerr<<n<<" "<<j<<" h "<<h<<" states "<<s.size()<<"\n";
 }
 cout<<"n "<<n<<" j "<<j<<" first returns "<<str(s[key(j,j,p[j])])<<" peak "<<peak<<"\n";
}
