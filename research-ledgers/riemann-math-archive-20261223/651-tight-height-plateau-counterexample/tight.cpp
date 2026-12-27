#include <algorithm>
#include <bit>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <vector>
using namespace std;
using U=__uint128_t;
int q,H;vector<U> clauses;uint64_t nodes=0,dead=0,pack=0,leaves=0,valid=0,shortcovers=0;
int pop(U a){return __builtin_popcountll((uint64_t)a)+__builtin_popcountll((uint64_t)(a>>64));}
void complete(U take,U avail,int r){
 if(r==0){
  leaves++;int g=0,a=0,b=0;
  for(int i=0;i<H;i++)if(take>>i&1){g=gcd(g,i+1);b=a;a=i+1;}
  if(g==1){valid++;cout<<"TIGHT_OR_LOW ";for(int i=0;i<H;i++)if(take>>i&1)cout<<i+1<<",";cout<<endl;}return;
 }
 while(pop(avail)>=r){U bit=avail&-avail;avail^=bit;complete(take|bit,avail,r-1);}
}
void dfs(U take,U avail,int r,const vector<U>& C){
 nodes++;if(pop(avail)<r){dead++;return;}
 if(C.empty()){if(r)shortcovers++;complete(take,avail,r);return;}
 if(!r){dead++;return;}
 U best=0;int n=H+1;vector<U> B;B.reserve(C.size());
 for(U c:C){U a=c&avail;int k=pop(a);if(!k){dead++;return;}if(k<n){n=k;best=a;}B.push_back(a);}
 // Lower bound from pairwise disjoint remaining clauses.
 sort(B.begin(),B.end(),[](U a,U b){return pop(a)<pop(b);});
 U used=0;int lb=0;for(U a:B)if(!(a&used)){used|=a;if(++lb>r){pack++;return;}}
 // Branch uniquely by first chosen member of the chosen clause.
 while(best){U bit=best&-best;best^=bit;avail^=bit;
  vector<U> N;N.reserve(C.size());for(U c:C)if(!(c&bit))N.push_back(c);
  dfs(take|bit,avail,r-1,N);
 }
}
int main(){int m;cin>>q>>H>>m;assert(H<=128);clauses.resize(m);for(U& c:clauses){string s;cin>>s;c=0;for(char ch:s)c=c*10+ch-'0';}dfs(0,H==128?~U(0):(U(1)<<H)-1,q,clauses);cout<<"q "<<q<<" H "<<H<<" nodes "<<nodes<<" dead "<<dead<<" pack "<<pack<<" leaves "<<leaves<<" valid "<<valid<<" short "<<shortcovers<<endl;}
