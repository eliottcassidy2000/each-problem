#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <set>
#include <vector>
using namespace std;
const int D=2522520,N=1<<14;
struct Row {int mx=-1,ties=0,count=0;vector<int>E;};
void upd(Row &r,int v,const vector<int>&E){r.count++;if(v>r.mx){r.mx=v;r.ties=1;r.E=E;}else if(v==r.mx)r.ties++;}
int main(){
 set<int> grid={0,D};for(int e=1;e<=14;e++)for(int t=D/(7*e);t<D;t+=D/(7*e))grid.insert(t);
 vector<int> bp(grid.begin(),grid.end());assert(bp.size()==449);
 array<Row,16> all{},pos{};
 for(int a=0;a<=14;a++){
 vector<int> site;for(int i=-a;i<=14-a;i++)if(i!=0)site.push_back(i);
 vector<array<int,7>> cm;for(int j=0;j+1<(int)bp.size();j++){array<int,7>m{};m[0]=bp[j+1]-bp[j];long long x=bp[j]+bp[j+1];for(int i=0;i<14;i++){int v=int((site[i]*x%(2*D)+2*D)%(2*D))/(2*D/7);if(v)m[v]|=1<<i;}cm.push_back(m);}
 for(int S=0;S<N;S++){if(a>0&&!(S&1))continue;int mass=0;for(auto m:cm){bool ok=true;for(int j=1;j<=6;j++)if(!(m[j]&S)){ok=false;break;}if(ok)mass+=m[0];}
 vector<int>E{0};for(int i=0;i<14;i++)if(S&(1<<i))E.push_back(site[i]);sort(E.begin(),E.end());upd(all[E.size()],mass,E);if(a==0)upd(pos[E.size()],mass,E);}
 }
 int expected[]={-1,0,0,0,0,0,0,372372,825396,1049763,1272557,1507792,1629056,1722565,1800084,1836330};
 int expectedp[]={-1,0,0,0,0,0,0,372372,825396,1049763,1272557,1466751,1627483,1719289,1790272,1836330};
 int total=0;
 for(int k=1;k<=15;k++){assert(all[k].mx==expected[k]&&pos[k].mx==expectedp[k]);total+=all[k].count;
 auto print=[&](Row r){auto g=gcd(r.mx,D);cout<<r.mx/g<<"/"<<D/g<<" ("<<r.count<<" shapes, "<<r.ties<<" ties)";};
 cout<<k<<" signed ";print(all[k]);cout<<"; positive ";print(pos[k]);cout<<"\n";}
 assert(total==131072);
}
