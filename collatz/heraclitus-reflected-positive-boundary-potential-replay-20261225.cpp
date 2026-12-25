#include <bits/stdc++.h>
using namespace std;
// p/q=11/20. T takes worst unknown next intercept high bit separately per branch.
int main(int argc,char**argv){
 int L=argc>1?atoi(argv[1]):12, N=1<<L,H=N/2, S=N*(N/4), it=argc>2?atoi(argv[2]):100;
 const uint64_t scale=1000000;
 int inv=1;while((3LL*inv)%N!=1)inv+=2;
 vector<int> slopes,index(N,-1);
 for(int M=1;M<N;M+=2)if(M%8==5||M%8==7){index[M]=slopes.size();slopes.push_back(M);}
 vector<uint32_t> p0(S),p1(S),a(S,scale);
 vector<uint64_t>b(S);
 for(int t=0;t<(int)slopes.size();t++){int M=slopes[t];
  for(int C=0;C<N;C++){int p[2];for(int e=0;e<2;e++){
   int f=e^(C&1),mp=(e==f?M:f?3*M:1LL*M*inv)%N;
   int cp=(((f?3:1)*C+f-mp*e)/2%H+H)%H;
   assert(index[mp]>=0);p[e]=index[mp]*N+cp;
  } p0[t*N+C]=p[0];p1[t*N+C]=p[1];}
 }
 auto T=[&](int i)->uint64_t{
   uint64_t v0=max(a[p0[i]],a[p0[i]+H]), v1=max(a[p1[i]],a[p1[i]+H]);
   return i&1 ? 220*(v0+v1) : 400*v0+121*v1;
 };
 for(int k=1;k<=it;k++){
   uint64_t mx=0; for(int i=0;i<S;i++){b[i]=T(i);mx=max(mx,b[i]);}
   for(int i=0;i<S;i++)a[i]=b[i]*scale/mx;
 }
 // Certificate bound ceil to millesimal. All integer products fit the stated 64-bit ranges.
 uint64_t maxnum=0,maxden=1;int idx=-1;uint32_t amin=scale;
 for(int i=0;i<S;i++){uint64_t n=T(i),d=a[i];assert(d>0);amin=min(amin,a[i]);if(n*maxden>maxnum*d){maxnum=n;maxden=d;idx=i;}}
 uint64_t K=(1000*maxnum+maxden-1)/maxden;
 for(int i=0;i<S;i++)assert(1000*T(i)<=K*a[i]);
 cout<<"L "<<L<<" states "<<S<<" iterations "<<it<<" min "<<amin<<" max "<<scale<<" ratio "<<maxnum<<"/"<<maxden<<" lambda <= "<<K<<"/1000 at M "<<slopes[idx/N]<<" C "<<idx%N<<"\n";
}
