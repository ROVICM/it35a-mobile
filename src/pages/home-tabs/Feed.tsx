
import { IonPage, IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent, IonList, IonListHeader, IonLabel, IonItem, IonCardHeader, IonCard, IonCardTitle, IonCardSubtitle, IonCardContent, IonCol, IonGrid, IonIcon, IonRow } from '@ionic/react';
import { thumbsUpOutline, chatboxEllipsesOutline, shareOutline } from 'ionicons/icons';

const Feed: React.FC = () =>{

   const games = [
          {name:'Snike io'},
          {name:'Strike'},
          {name:'GTA 5'},
          {name:'NBA'},
          {name:'MLBB'}
   ]

      return(
           <IonPage>
              <IonHeader>
                  <IonToolbar>
                    <IonButtons>
                        <IonMenuButton></IonMenuButton>
                        <IonTitle>Feed</IonTitle>
                  </IonButtons>

                 </IonToolbar>
              </IonHeader>
               <IonContent className="ion-padding">
                <IonList inset={true}>

                  {games.map((item,index) => (
                   <IonItem>
                     <IonCard>
                         <IonGrid>
                           <IonRow>
                              <IonCol>
                                   <img style={{width:"200px", height:"200px"}} alt="Silhouette of mountains" src="https://ionicframework.com/docs/img/demos/card-media.png" />
                                </IonCol>
                                <IonCol>
                                     <IonCardHeader>
                                          <IonCardTitle>Card Title</IonCardTitle>
                                          <IonCardSubtitle>Card Subtitle</IonCardSubtitle>
                                     </IonCardHeader>
                                    <IonCardContent>Here's a small text description for the card content. Nothing more, nothing less.</IonCardContent>
                               </IonCol>
                              
                               </IonRow>
                        </IonGrid>
                        <IonGrid>
                            <IonRow>
                            <IonCol>
                                <IonButtons>
                                   <IonIcon icon={thumbsUpOutline}></IonIcon>
                                   <IonLabel style={{marginLeft:"3px"}}> Like</IonLabel>
                                </IonButtons>
                            </IonCol>
                            <IonCol>
                                <IonButtons>
                                   <IonIcon icon={chatboxEllipsesOutline}></IonIcon>
                                   <IonLabel style={{marginLeft:"3px"}}> Comment</IonLabel>
                                  </IonButtons>
                            </IonCol>
                            <IonCol>
                               <IonButtons>
                                   <IonIcon icon={shareOutline}></IonIcon>
                                   <IonLabel style={{marginLeft:"3px"}}> Share</IonLabel>
                               </IonButtons>
                            </IonCol>
                            </IonRow>
                        </IonGrid>
                   
                    </IonCard>
                  </IonItem>

              ))}
              
              </IonList>
         </IonContent>
      </IonPage>
      );

};
export default Feed;