# Transfer 570 C++ replay
Compile the grid and CRT programs separately with g++ -O3. For the two small-stride banks apply the printed source diffs. Numerical results below.
```
#include <bits/stdc++.h>
using namespace std;
int main(){
 for(int d=2;d<=84;d++){
  int q=13*d,L=q/2+1,nw=(L+63)/64;
  vector<vector<unsigned long long>> allow(q,vector<unsigned long long>(nw));
  for(int v=0;v<q;v++) if(v%d) for(int t=1;t<L;t++) if(t%13){
   int z=v*t%q,r=t%13;
   if(min(z,q-z)<d || (r==1&&z==q-d) || (r==12&&z==d)) allow[v][t/64]|=1ULL<<(t%64);
  }
  vector<pair<int,int>> R;
  for(int i=0;i<12;i++)for(int j=i+1;j<12;j++)R.push_back({i,j});
  long long win=0,tests=0,empty=0;set<int>hs;
  vector<tuple<int,int,int,int>>ex;
  for(int a=0;a<q;a++)if(gcd(a,d)==1){
   vector<vector<unsigned long long>> safe(12,vector<unsigned long long>(nw));
   for(int i=0;i<12;i++)for(int t=1;t<L;t++)if(t%13){
    int z=(a+i*d)*t%q;
    if(min(z,q-z)>d)safe[i][t/64]|=1ULL<<(t%64);
   }
   int m=(d+12)/13-1;int H=m>1?min(d/2,2*d/(13*(m-1))):d/2;
   vector<pair<int,int>>cand;
   for(int v=1;v<q;v++)if(v%d){
    // inverse via testing signed h, bounds omit duplicates
    for(int h=-H;h<=H;h++)if(h&&(v-h*a)%d==0){cand.push_back({v,h});break;}
   }
   for(auto [i,j]:R){
    vector<unsigned long long>bad(nw,~0ULL);
    for(int s=0;s<12;s++)if(s!=i&&s!=j)for(int u=0;u<nw;u++)bad[u]&=safe[s][u];
    bool any=false;for(auto z:bad)any|=z!=0;empty+=!any;
    for(auto [v,h]:cand){
     tests++;
     bool ok=true;for(int u=0;u<nw;u++)if(bad[u]&~allow[v][u]){ok=false;break;}
     if(ok){win++;hs.insert(h);if(ex.size()<2)ex.emplace_back(a,i,j,v);}
    }
   }
  }
  cout<<d<<" tests "<<tests<<" wins "<<win<<" empty "<<empty<<" h";
  for(int h:hs)cout<<" "<<h;cout<<" ex";
  for(auto [a,i,j,v]:ex)cout<<" ("<<a<<","<<i<<","<<j<<","<<v<<")";cout<<endl;
 }
}
=== grid summary ===
stride22..84 checks 136502652
=== CRT bank ===
#include <bits/stdc++.h>
using namespace std;
int main(){
 vector<pair<int,int>> R;for(int i=0;i<12;i++)for(int j=i+1;j<12;j++)R.push_back({i,j});
 for(int d=8;d<=21;d++){
  vector<char>P(d*d*66,1);
  for(int a=0;a<d;a++)for(int v=0;v<d;v++)if(gcd(a,d)!=1||v==0)for(int r=0;r<66;r++)P[(a*d+v)*66+r]=0;
  for(int m:{13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,39,40,42,48,52,65,78}){
   if(!count(P.begin(),P.end(),1))break;
   int q=m*d,L=q/2+1,nw=(L+63)/64;
   vector<char>N(P.size(),0);
   vector<vector<unsigned long long>> allow(q,vector<unsigned long long>(nw));
   for(int v=0;v<q;v++) if(v%d)for(int t=1;t<L;t++){
     int r=t%m;int wd=13*min(r,m-r);
     if(wd<m)continue;
     int z=v*t%q,zd=13*min(z,q-z);
     if(zd<q||(wd==m&&zd==q&&((2*r<m)!=(2*z<q))))allow[v][t/64]|=1ULL<<(t%64);
   }
   long long tests=0;
   for(int a=0;a<q;a++)if(gcd(a,d)==1){
    int A=a%d;bool alive=false;for(int v=1;v<d;v++)for(int r=0;r<66;r++)alive|=P[(A*d+v)*66+r];if(!alive)continue;
    vector<vector<unsigned long long>> safe(12,vector<unsigned long long>(nw));
    for(int i=0;i<12;i++)for(int t=1;t<L;t++){
     int r=t%m;if(13*min(r,m-r)<m)continue;
     int z=(a+i*d)*t%q;
     if(13*min(z,q-z)>q)safe[i][t/64]|=1ULL<<(t%64);
    }
    for(int r=0;r<66;r++){
     auto [i,j]=R[r];bool have=false;for(int v=1;v<d;v++)have|=P[(A*d+v)*66+r]&&!N[(A*d+v)*66+r];if(!have)continue;
     vector<unsigned long long>bad(nw,~0ULL);
     for(int s=0;s<12;s++)if(s!=i&&s!=j)for(int u=0;u<nw;u++)bad[u]&=safe[s][u];
     for(int v0=1;v0<d;v0++){
      int idx=(A*d+v0)*66+r;if(!P[idx]||N[idx])continue;
      for(int v=v0;v<q;v+=d){
       tests++;bool ok=true;for(int u=0;u<nw;u++)if(bad[u]&~allow[v][u]){ok=false;break;}
       if(ok){N[idx]=1;break;}
      }
     }
    }
   }
   P.swap(N);
   cout<<"d "<<d<<" m "<<m<<" charts "<<count(P.begin(),P.end(),1)<<" tests "<<tests<<endl;
  }
 }
}
d 8 m 13 charts 1848 tests 25028
d 8 m 14 charts 0 tests 362208
d 9 m 13 charts 3168 tests 54292
d 9 m 14 charts 0 tests 620928
d 10 m 13 charts 2376 tests 52910
d 10 m 14 charts 0 tests 465696
d 11 m 13 charts 6600 tests 208405
d 11 m 14 charts 0 tests 1293600
d 12 m 13 charts 2904 tests 123952
d 12 m 14 charts 0 tests 569184
d 13 m 13 charts 0 tests 1606176
d 14 m 13 charts 324 tests 837079
d 14 m 14 charts 0 tests 63504
d 15 m 13 charts 576 tests 1192903
d 15 m 14 charts 0 tests 112896
d 16 m 13 charts 1968 tests 1164371
d 16 m 14 charts 0 tests 385728
d 17 m 13 charts 3648 tests 2500606
d 17 m 14 charts 0 tests 715008
d 18 m 13 charts 396 tests 1085883
d 18 m 14 charts 0 tests 77616
d 19 m 13 charts 2376 tests 3396918
d 19 m 14 charts 0 tests 465696
d 20 m 13 charts 288 tests 1671411
d 20 m 14 charts 0 tests 56448
d 21 m 13 charts 288 tests 2652794
d 21 m 14 charts 0 tests 56448
=== small modifications ===
--- r570crt.cpp	2026-12-26 16:25:08.389672179 -0700
+++ r570crt67.cpp	2026-12-26 16:26:15.235799108 -0700
@@ -2,7 +2,7 @@
 using namespace std;
 int main(){
  vector<pair<int,int>> R;for(int i=0;i<12;i++)for(int j=i+1;j<12;j++)R.push_back({i,j});
- for(int d=8;d<=21;d++){
+ for(int d=6;d<=7;d++)for(int b=1;b<=2;b++){
   vector<char>P(d*d*66,1);
   for(int a=0;a<d;a++)for(int v=0;v<d;v++)if(gcd(a,d)!=1||v==0)for(int r=0;r<66;r++)P[(a*d+v)*66+r]=0;
   for(int m:{13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,39,40,42,48,52,65,78}){
@@ -11,7 +11,7 @@
    vector<char>N(P.size(),0);
    vector<vector<unsigned long long>> allow(q,vector<unsigned long long>(nw));
    for(int v=0;v<q;v++) if(v%d)for(int t=1;t<L;t++){
-     int r=t%m;int wd=13*min(r,m-r);
+     int r=b*t%m;int wd=13*min(r,m-r);
      if(wd<m)continue;
      int z=v*t%q,zd=13*min(z,q-z);
      if(zd<q||(wd==m&&zd==q&&((2*r<m)!=(2*z<q))))allow[v][t/64]|=1ULL<<(t%64);
@@ -21,7 +21,7 @@
     int A=a%d;bool alive=false;for(int v=1;v<d;v++)for(int r=0;r<66;r++)alive|=P[(A*d+v)*66+r];if(!alive)continue;
     vector<vector<unsigned long long>> safe(12,vector<unsigned long long>(nw));
     for(int i=0;i<12;i++)for(int t=1;t<L;t++){
-     int r=t%m;if(13*min(r,m-r)<m)continue;
+     int r=b*t%m;if(13*min(r,m-r)<m)continue;
      int z=(a+i*d)*t%q;
      if(13*min(z,q-z)>q)safe[i][t/64]|=1ULL<<(t%64);
     }
@@ -39,7 +39,7 @@
     }
    }
    P.swap(N);
-   cout<<"d "<<d<<" m "<<m<<" charts "<<count(P.begin(),P.end(),1)<<" tests "<<tests<<endl;
+   cout<<"d "<<d<<" b "<<b<<" m "<<m<<" charts "<<count(P.begin(),P.end(),1)<<" tests "<<tests<<endl;
   }
  }
 }
d 6 b 1 m 13 charts 660 tests 5125
d 6 b 1 m 14 charts 0 tests 129360
d 6 b 2 m 13 charts 660 tests 5061
d 6 b 2 m 14 charts 608 tests 19608
d 6 b 2 m 15 charts 0 tests 136800
d 7 b 1 m 13 charts 2376 tests 20293
d 7 b 1 m 14 charts 0 tests 465696
d 7 b 2 m 13 charts 2376 tests 20289
d 7 b 2 m 14 charts 1444 tests 193016
d 7 b 2 m 15 charts 0 tests 324900
--- r570crt67.cpp	2026-12-26 16:26:15.235799108 -0700
+++ r570crt35.cpp	2026-12-26 16:26:55.134447289 -0700
@@ -2,7 +2,7 @@
 using namespace std;
 int main(){
  vector<pair<int,int>> R;for(int i=0;i<12;i++)for(int j=i+1;j<12;j++)R.push_back({i,j});
- for(int d=6;d<=7;d++)for(int b=1;b<=2;b++){
+ for(int d=3;d<=5;d++)for(int b=1;b<=(d==3?4:d==4?2:1);b++){
   vector<char>P(d*d*66,1);
   for(int a=0;a<d;a++)for(int v=0;v<d;v++)if(gcd(a,d)!=1||v==0)for(int r=0;r<66;r++)P[(a*d+v)*66+r]=0;
   for(int m:{13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,39,40,42,48,52,65,78}){
d 3 b 1 m 13 charts 264 tests 545
d 3 b 1 m 14 charts 0 tests 51744
d 3 b 2 m 13 charts 264 tests 545
d 3 b 2 m 14 charts 260 tests 1798
d 3 b 2 m 15 charts 0 tests 58500
d 3 b 3 m 13 charts 264 tests 545
d 3 b 3 m 14 charts 0 tests 51744
d 3 b 4 m 13 charts 264 tests 537
d 3 b 4 m 14 charts 260 tests 1798
d 3 b 4 m 15 charts 0 tests 58500
d 4 b 1 m 13 charts 396 tests 1407
d 4 b 1 m 14 charts 0 tests 77616
d 4 b 2 m 13 charts 396 tests 1400
d 4 b 2 m 14 charts 390 tests 3512
d 4 b 2 m 15 charts 0 tests 87750
d 5 b 1 m 13 charts 1056 tests 4878
d 5 b 1 m 14 charts 0 tests 206976

```
