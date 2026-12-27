#include<bits/stdc++.h>
using namespace std;
using L=long long;using I=__int128_t;
const L D=388080, Q=1000000000;
using Pair=pair<L,L>;
struct Core{vector<pair<int,int>>g;L len=0,Lmax=0;int h,gcdv,sum;L delta=LLONG_MAX; L tariff=0;array<L,29> caps{};int tA=0,tB=0,tC=0;int A=0,B=0,C=0;int mask;};
L b3(L n){n%=D;if(n<0)n+=D;return n*(2*n*n-3*D*n+D*D);}
vector<Pair> clip(vector<Pair> G,int v){vector<Pair>H;for(auto[l,r]:G)for(L k=l*v/D;k<=r*v/D;k++){L a=max(l,(14*k+1)*(D/(14*v))),b=min(r,(14*k+13)*(D/(14*v)));if(a<b)H.push_back({a,b});}return H;}
L flo(L a,L b){L q=a/b;if(a%b<0)--q;return q;}
L nints(L a,L b,L den){if(b<=a)return 0;return max(0LL,flo(b-1,den)-flo(a,den));}
L trap(const vector<Pair>& G,int A,int B,int C){
 L z=0,dd=14*C*D;
 for(auto[l,r]:G)for(int k=0;k<C;k++){
  L l0=14LL*A*(l+k*D),r0=14LL*A*(r+k*D);
  for(int j=0;j<=C;j++){
   L yl=max(0,14*j-1),yr=min(14*C,14*j+1);
   L p=(L)B*yl*D, q=(L)B*yr*D;
   z+=nints(l0+p-(L)C*D,r0+q+(L)C*D,dd);
   L v=p+(L)C*D,w=q-(L)C*D;
   z+=nints(l0+v,r0+v,dd);
   if(v!=w)z+=nints(l0+w,r0+w,dd);
  }
 }
 return z;
}
int main(){vector<Core> cores;set<L> ep;vector<vector<Pair>> Gs;
for(int mask=0;mask<1<<12;mask++)if(__builtin_popcount(mask)==6){
 Core X;X.mask=mask;X.gcdv=0;X.h=0;X.sum=0;
 for(int i=1;i<=12;i++)if(mask>>(i-1)&1){X.gcdv=gcd(X.gcdv,i);X.h=i;}
 X.h/=X.gcdv;vector<Pair>G{{0,D}};for(int i=1;i<=12;i++)if(mask>>(i-1)&1){int v=i/X.gcdv;X.sum+=v;G=clip(G,v);}
 vector<Pair> H;for(auto[l,r]:G){if(l<D/2&&r>D/2){H.push_back({l,D/2});H.push_back({D/2,r});}else H.push_back({l,r});}G=H;for(auto[l,r]:G){X.len+=r-l;X.Lmax=max(X.Lmax,r-l);ep.insert(l);ep.insert(r);}
 // use only half by symmetry; zero under all normalized cores at 0, .5 due to at least one even even after gcd.
 for(auto[l,r]:G)assert(r<=D/2||l>=D/2);
 cores.push_back(X);Gs.push_back(G);
}
vector<L> E(ep.begin(),ep.end());map<L,int>idx;for(int i=0;i<(int)E.size();i++)idx[E[i]]=i;
for(int i=0;i<(int)cores.size();i++)for(auto[l,r]:Gs[i])if(r<=D/2)cores[i].g.push_back({idx[l],idx[r]});
L N=0,zero=0;vector<L>f(E.size());
for(int b=1;b<=24;b++)for(int c=1;c<=b;c++)if(b*c<=24)for(int A=0;A<=4095/(b*c);A++)if(gcd(gcd(A,b),c)==1){
 N++;L d=(b-c)*(D/14),s=(b+c)*(D/14);
 if(A){
  for(int j=0;j<(int)E.size();j++){L x=A*E[j];f[j]=b3(x+d)+b3(x-d)-b3(x+s)-b3(x-s);}
  I den=(I)6*A*b*c*D*D*D;
  for(auto &X:cores){I n=den/49*X.len/D; // exact: den divisible 49*D for all A,b,c
   assert((den*X.len)%(49*D)==0);
   for(auto[l,r]:X.g)n+=(I)f[r]-f[l];
   assert(n>=0);L a=(I)Q*n/den;
   if(!n)zero++;else{I numer=(I)(4*X.g.size()*c+8*A+1+(6*X.sum+6)/7)*den; L t=(numer+n-1)/n;if(t>X.tariff){X.tariff=t;X.tA=A;X.tB=b;X.tC=c;}L Tn=0;if(c<=14*X.gcdv && (I)(7*b-10*c)*2001<=7*c)Tn=trap(Gs[&X-&cores[0]],A,b,c);for(int k=0;k<29;k++){int z=2000+250*k;if(c<=14*X.gcdv && (I)(7*b-10*c)*(z+1)<=7*c){L v=(6*X.sum+6)/7;I w=(I)A*(z+1);
    I ed=4LL*(b*(z+1)-X.gcdv),en=(I)Tn*b*(z+1);
    I Eold=numer/den-v;if(en>ed*Eold){en=Eold;ed=1;}
    I top=den*(en+ed*v),bot=n*ed;L rr=(top+bot-1)/bot;
    if(w*bot>(I)X.gcdv*top){I nn=(I)v*den*w*ed,dd=w*n*ed-en*den*X.gcdv;assert(dd>0);rr=(nn+dd-1)/dd;}
    X.caps[k]=max(X.caps[k],rr);}}}
   if(a<X.delta){X.delta=a;X.A=A;X.B=b;X.C=c;}
  }
 }else{
  auto b2=[&](L x)->I{x%=D;if(x<0)x+=D;return (I)6*x*x-(I)6*x*D+(I)D*D;};
  I dn=(I)12*b*c*D*D,nn=dn/49+b2(d)+b2(-d)-b2(s)-b2(-s);
  assert(nn>=0 && dn%49==0);
  for(auto &X:cores){I n=nn*X.len,den=dn*D;L a=(I)Q*n/den;if(!n)zero++;else{I numer=(I)(4*X.g.size()*c+1+(6*X.sum+6)/7)*den;L t=(numer+n-1)/n;if(t>X.tariff){X.tariff=t;X.tA=A;X.tB=b;X.tC=c;}L Tn=0;if(c<=14*X.gcdv && (I)(7*b-10*c)*2001<=7*c)Tn=trap(Gs[&X-&cores[0]],A,b,c);for(int k=0;k<29;k++){int z=2000+250*k;if(c<=14*X.gcdv && (I)(7*b-10*c)*(z+1)<=7*c){L v=(6*X.sum+6)/7;I w=(I)A*(z+1);
    I ed=4LL*(b*(z+1)-X.gcdv),en=(I)Tn*b*(z+1);
    I Eold=numer/den-v;if(en>ed*Eold){en=Eold;ed=1;}
    I top=den*(en+ed*v),bot=n*ed;L rr=(top+bot-1)/bot;
    if(w*bot>(I)X.gcdv*top){I nn=(I)v*den*w*ed,dd=w*n*ed-en*den*X.gcdv;assert(dd>0);rr=(nn+dd-1)/dd;}
    X.caps[k]=max(X.caps[k],rr);}}}if(a<X.delta){X.delta=a;X.A=A;X.B=b;X.C=c;}}
 }
}
cerr<<"rows "<<N<<" cores "<<cores.size()<<" checks "<<N*cores.size()<<" zero "<<zero<<" endpoints "<<E.size()<<endl;
for(auto &X:cores){cout<<X.mask<<" "<<X.h<<" "<<X.gcdv<<" "<<X.sum<<" "<<X.len<<" "<<X.g.size()*2<<" "<<X.Lmax<<" "<<X.delta<<" "<<X.A<<" "<<X.B<<" "<<X.C<<" "<<X.tariff<<" "<<X.tA<<" "<<X.tB<<" "<<X.tC;for(auto t:X.caps)cout<<" "<<t;cout<<"\n";}
}
