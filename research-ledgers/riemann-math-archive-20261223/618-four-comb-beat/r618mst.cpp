#include<bits/stdc++.h>
using namespace std;
int main(){int w[463]={};for(int i=1;i<=462;i++)cin>>w[i];long long bad=0,cnt=0;int mn=INT_MAX;array<int,3>arg{};
for(int a=1;a<461;a++)for(int b=a+1;b<462;b++)for(int c=b+1;c<=462;c++){int x[4]={0,a,b,c},D[4]={0,w[a],w[b],w[c]},sum=0,mask=1;for(int k=0;k<3;k++){int z=-1;for(int j=1;j<4;j++)if(!(mask>>j&1)&&(z<0||D[j]>D[z]))z=j;sum+=D[z];mask|=1<<z;for(int j=1;j<4;j++)if(!(mask>>j&1))D[j]=max(D[j],w[abs(x[z]-x[j])]);}cnt++;if(sum<mn){mn=sum;arg={a,b,c};}if(sum<=1000000000/7)bad++;}
assert(bad==0 && mn==167197642 && cnt==16328620);cout<<"checks "<<cnt<<" bad "<<bad<<" min "<<mn<<" at ";for(auto x:arg)cout<<x<<" ";cout<<endl;}
