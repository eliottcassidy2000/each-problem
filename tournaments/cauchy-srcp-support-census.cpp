#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
int n,idx[10][10],A[10][10];
vector<int> perm;
U canonical(U mask,int v){
 int a[10][10]={};int id=0,deg[10]={};
 for(int i=0;i<v;i++)for(int j=i+1;j<v;j++){a[i][j]=(mask>>id++)&1;a[j][i]=1-a[i][j];deg[i]+=a[i][j];deg[j]+=a[j][i];}
 vector<int> p(v);iota(p.begin(),p.end(),0);
 sort(p.begin(),p.end(),[&](int i,int j){return pair<int,int>(deg[i],i)<pair<int,int>(deg[j],j);});
 vector<pair<int,int>> groups;for(int i=0;i<v;){int j=i+1;while(j<v&&deg[p[j]]==deg[p[i]])j++;groups.push_back({i,j});i=j;}
 U best=~0ull;function<void(int)>go=[&](int g){if(g==(int)groups.size()){U q=0;int z=0;for(int i=0;i<v;i++)for(int j=i+1;j<v;j++)q|=U(a[p[i]][p[j]])<<z++;best=min(best,q);return;}auto [i,j]=groups[g];sort(p.begin()+i,p.begin()+j);do{go(g+1);}while(next_permutation(p.begin()+i,p.begin()+j));};go(0);return best;
}
vector<U> next_classes(vector<U> &old,int v){unordered_set<U> s;int w=v-1;for(U m:old)for(int b=0;b<(1<<w);b++){int z=0,z0=0;U x=0;for(int i=0;i<v;i++)for(int j=i+1;j<v;j++){int val=(j==w)?((b>>i)&1):((m>>z0++)&1);x|=U(val)<<z++;}s.insert(canonical(x,v));}return vector<U>(s.begin(),s.end());}
vector<vector<int>> arcs;vector<int> path;set<int> supports;
void dfs(int root,int v,int used){
 if(path.size()>=3&&path.size()%2&&A[v][root]){
  supports.insert(used);int k=(path.size()-3)/2;for(size_t i=0;i+1<path.size();i++)arcs[idx[path[i]][path[i+1]]][k]++;
  arcs[idx[v][root]][k]++;
 }
 for(int w=root+1;w<n;w++)if(!(used>>w&1)&&A[v][w]){path.push_back(w);dfs(root,w,used|(1<<w));path.pop_back();}
}
pair<vector<int>,long long> prof(U mask,int mode=0){
 int z=0;for(int i=0;i<n;i++)for(int j=i+1;j<n;j++){A[i][j]=(mask>>z)&1;A[j][i]=1-A[i][j];idx[i][j]=idx[j][i]=z++;}
 supports.clear();arcs.assign(z,vector<int>((n-1)/2));for(int r=0;r<n;r++){path={r};dfs(r,r,1<<r);}
 if(mode==3||mode==4){for(auto &a:arcs)fill(a.begin(),a.end(),0);for(int m:supports){int k=(__builtin_popcount((unsigned)m)-3)/2;for(int i=0;i<n;i++)if(m>>i&1)for(int j=i+1;j<n;j++)if(m>>j&1)arcs[idx[i][j]][k]++;}}int K=(n-1)/2;if(mode==1)K=min(K,2);if(mode==5)K=min(K,1);for(auto &a:arcs)a.resize(K);
 vector<int> p;
 if(mode==2||mode==4){for(int k=0;k<K;k++){vector<int>b;for(auto &a:arcs)b.push_back(a[k]);sort(b.begin(),b.end());p.insert(p.end(),b.begin(),b.end());}}
 else {sort(arcs.begin(),arcs.end());for(auto &a:arcs)p.insert(p.end(),a.begin(),a.end());}
 long long dp[1<<10][10]={};for(int i=0;i<n;i++)dp[1<<i][i]=1;
 for(int m=1;m<(1<<n);m++)for(int i=0;i<n;i++)if((m>>i&1)&&dp[m][i])for(int j=0;j<n;j++)if(!(m>>j&1)&&A[i][j])dp[m|(1<<j)][j]+=dp[m][i];
 long long H=0;for(int i=0;i<n;i++)H+=dp[(1<<n)-1][i];return {p,H};
}
int main(int argc,char**argv){int mx=argc>1?atoi(argv[1]):8;vector<U> old={0};for(n=2;n<=mx;n++){old=next_classes(old,n);cerr<<"n "<<n<<" classes "<<old.size()<<endl;for(int mode=3;mode<6;mode++){map<vector<int>,map<long long,U>> bank;for(U m:old){auto [p,H]=prof(m,mode);bank[p][H]=m;}int bad=0;for(auto &[p,hs]:bank)if(hs.size()>1){bad++;if(bad<=3){cout<<"n "<<n<<" mode "<<mode<<" collision ";for(auto [h,m]:hs)cout<<h<<":"<<m<<" ";cout<<"; profile ";for(auto x:p)cout<<x<<",";cout<<endl;}}cout<<"n "<<n<<" mode "<<mode<<" profiles "<<bank.size()<<" conflicts "<<bad<<endl;}}}
