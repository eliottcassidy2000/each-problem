#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <numeric>
#include <string>
#include <vector>
#include <omp.h>
using namespace std;
using U=__uint128_t;
const int LIMIT=2048;
struct Q {int64_t n,d;};
struct Iv {Q a,b;};
using Bank=vector<Iv>;
Q rat(int64_t n,int64_t d){auto g=gcd(n,d);return {n/g,d/g};}
int cmp(Q a,Q b){auto z=a.n*b.d-b.n*a.d;return z<0?-1:z>0?1:0;}
Q sm(Q a,Q b){return cmp(a,b)<=0?a:b;}
Q lg(Q a,Q b){return cmp(a,b)>=0?a:b;}
Q sub(Q b,Q a){return rat(b.n*a.d-a.n*b.d,b.d*a.d);}
Q mid(Q a,Q b){return rat(a.n*b.d+b.n*a.d,2*a.d*b.d);}
string str(Q q){return to_string(q.n)+"/"+to_string(q.d);}
U lcm128(U D,uint64_t x){return D/gcd(uint64_t(D%x),x)*x;}
U tick(Q q,U D){assert(D%q.d==0);return (D/q.d)*q.n;}
vector<Bank> safe(LIMIT+1);
Bank makeSafe(int p){Bank J;for(int j=0;2*(14*j+1)<=14*p;j++){auto a=rat(14*j+1,14*p),b=sm(rat(14*j+13,14*p),{1,2});if(cmp(a,b)<=0)J.push_back({a,b});}return J;}
Bank meet(const Bank&A,const Bank&B){Bank C;C.reserve(min(A.size(),B.size())+1);size_t i=0,j=0;while(i<A.size()&&j<B.size()){auto a=lg(A[i].a,B[j].a),b=sm(A[i].b,B[j].b);if(cmp(a,b)<=0)C.push_back({a,b});int c=cmp(A[i].b,B[j].b);if(c<=0)i++;if(c>=0)j++;}return C;}
pair<Q,int> longest(const Bank&I){Q L={0,1};int wi=-1;for(int j=0;j<(int)I.size();j++){auto w=sub(I[j].b,I[j].a);if(cmp(w,L)>0){L=w;wi=j;}}return {L,wi};}
struct Stats {array<uint64_t,7> nodes{},tails{};array<int,7> maxCut{};uint64_t strict=0,eq=0,witnessChecks=0,early=0; vector<string> eqRows;};
int cutFor(const Bank&I,int r,U D,int lo,Q L,Stats&st){
 // Early certificate using a single component; avoids scanning windows if no child survives.
 if(r==1){int direct=L.d/(7*L.n)+1;if(direct<=lo){st.early++;return lo;}}
 else if(U(6)*r*L.d<U(7)*(7-r)*L.n*lo){st.early++;return lo;}
 U h=0,best=0,prev=0;for(auto x:I){U A=tick(x.a,D),B=tick(x.b,D),g=A-prev;if(h<=U(r)*g)h=0;else h-=U(r)*g;h+=U(7-r)*(B-A);best=max(best,h);prev=B;}
 assert(best>0);
 U cut128=U(6)*r*D/(7*best)+1;assert(cut128<=LIMIT);
 int cut=int(cut128);
 auto passes=[&](int a){U num=0,den=1;for(int j=0;j<r;j++){num=num*(a+j)+den;den*=a+j;}return 6*D*num<7*best*den;};
 assert(cut<lo||passes(cut));while(cut>lo&&passes(cut-1))cut--;
 if(r==1)cut=min(cut,int(L.d/(7*L.n)+1));
 return max(lo,cut);
}
void checkPoint(const vector<int>&S,Q t,Stats&st,bool strict){
 for(int v:S){int64_t rem=(v*t.n)%t.d;int64_t delta=14*min(rem,t.d-rem);assert(strict?delta>t.d:delta>=t.d);st.witnessChecks++;}
}
void search(vector<int>&S,const Bank&I,int last,int r,U D,Stats&st){
 st.nodes[r]++;assert(!I.empty());auto [L,wi]=longest(I);
 if(r==0){if(L.n){st.strict++;checkPoint(S,mid(I[wi].a,I[wi].b),st,true);}else{st.eq++;string row;for(int v:S)row+=to_string(v)+",";row+=" : ";for(auto x:I){checkPoint(S,x.a,st,false);row+=str(x.a)+",";}st.eqRows.push_back(row);}return;}
 assert(L.n>0);int cut=cutFor(I,r,D,last+1,L,st);assert(cut<=LIMIT);st.tails[r]++;st.maxCut[r]=max(st.maxCut[r],cut);
 for(int a=last+1;a<cut;a++){S.push_back(a);auto J=meet(I,safe[a]);search(S,J,a,r-1,lcm128(D,14ULL*a),st);S.pop_back();}
}
void printArr(array<uint64_t,7> a,int k){cout<<"[";for(int i=0;i<=k;i++){if(i)cout<<",";cout<<a[i];}cout<<"]";}
void scan(int k){vector<vector<int>> Ps;for(int m=0;m<8192;m++)if(__builtin_popcount((unsigned)m)==13-k){vector<int>P;for(int i=0;i<13;i++)if(m&(1<<i))P.push_back(i+1);Ps.push_back(P);}
 vector<Stats> per(Ps.size());int done=0;
 #pragma omp parallel for schedule(dynamic,1)
 for(int i=0;i<(int)Ps.size();i++){auto S=Ps[i];U D=2;Bank I={{{0,1},{1,2}}};for(int p:S){D=lcm128(D,14ULL*p);I=meet(I,safe[p]);}search(S,I,13,k,D,per[i]);
 #pragma omp critical
 {done++;if(k==6&&done%100==0)cerr<<"k6 roots "<<done<<"/"<<Ps.size()<<"\n";}
 }
 Stats t;for(auto&s:per){for(int i=0;i<=k;i++){t.nodes[i]+=s.nodes[i];t.tails[i]+=s.tails[i];t.maxCut[i]=max(t.maxCut[i],s.maxCut[i]);}t.strict+=s.strict;t.eq+=s.eq;t.witnessChecks+=s.witnessChecks;t.early+=s.early;for(auto x:s.eqRows)t.eqRows.push_back(x);}
 cout<<"k="<<k<<" P="<<Ps.size()<<" nodes=";printArr(t.nodes,k);cout<<" cut=[";for(int i=0;i<=k;i++){if(i)cout<<",";cout<<t.maxCut[i];}cout<<"] strict="<<t.strict<<" eq="<<t.eq<<" exactWitnessChecks="<<t.witnessChecks<<" early="<<t.early<<"\n";for(auto row:t.eqRows)cout<<"eq "<<row<<"\n";cout<<flush;
}
int main(int argc,char**argv){for(int p=1;p<=LIMIT;p++)safe[p]=makeSafe(p);int a=argc>1?atoi(argv[1]):1,b=argc>2?atoi(argv[2]):6;for(int k=a;k<=b;k++)scan(k);}
