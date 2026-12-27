#include <bits/stdc++.h>
using namespace std;using U=__uint128_t;int pop(U x){return __builtin_popcountll((uint64_t)x)+__builtin_popcountll((uint64_t)(x>>64));}
vector<U> M;
long long nodes=0;
U sol=0;
bool dfs(U S,U F,int budget){
 nodes++;
 if(!budget){for(U m:M)if(!(m&S))return false;sol=S;return true;}
 vector<U> R;U best=0;int size=100;
 for(U m:M)if(!(m&S)){U t=m&~F;if(!t)return false;R.push_back(t);int k=pop(t);if(k<size){best=t;size=k;}}
 if(R.empty()){sol=S;return true;}
 // Exact lower bound by greedily packing disjoint remaining constraints.
 sort(R.begin(),R.end(),[](U a,U b){return pop(a)<pop(b);});
 U unionn=0;int lb=0;for(U r:R)if(!(unionn&r)){unionn|=r;if(++lb>budget)return false;}
 // choose most constraining smallest row (sum inverse sizes hit)
 vector<pair<int,U>> choices;
 for(U t=best;t;t&=t-1){U b=t&-t;int h=0;for(U r:R)if(r&b)h+=100/pop(r);choices.push_back({h,b});}
 sort(choices.rbegin(),choices.rend());
 for(auto [h,b]:choices){if(dfs(S|b,F,budget-1))return true;F|=b;}
 return false;
}
int main(int argc,char**argv){
 int H=atoi(argv[1]);bool strict=argc>2;U all=(U(1)<<H)-1;
 for(int q=2;q<=2*H;q++)for(int r=1;2*r<=q;r++)if(gcd(q,r)==1){
  U bad=0;for(int v=1;v<=H;v++){int d=min(v*r%q,(-v*r%q+q)%q);if(strict?13*d<=q:13*d<q)bad|=U(1)<<(v-1);}
  if(pop(all^bad)>=13)M.push_back(bad);
 }
 for(int q=2;q<=14;q++){U m=0;for(int v=q;v<=H;v+=q)m|=U(1)<<(v-1);M.push_back(m);}
 for(int p=2;p<=H;p++){bool prime=true;for(int i=2;i*i<=p;i++)if(p%i==0)prime=false;if(!prime)continue;U m=0;for(int v=1;v<=H;v++)if(v%p)m|=U(1)<<(v-1);M.push_back(m);}
 sort(M.begin(),M.end(),[](U a,U b){return pair(pop(a),a)<pair(pop(b),b);});
 vector<U>K;for(U m:M){bool ok=true;for(U n:K)if((m&n)==n){ok=false;break;}if(ok)K.push_back(m);}M=K;
 bool found=dfs(0,0,13);
 cout<<"H "<<H<<" clauses "<<M.size()<<" nodes "<<nodes<<" found "<<found<<"\n";if(found){for(int v=1;v<=H;v++)if(sol>>(v-1)&1)cout<<v<<" ";cout<<endl;}
}
