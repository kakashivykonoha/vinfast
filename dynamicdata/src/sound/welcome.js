const welcomeAudio = new Audio('/sounds/welcome.mp3');
const Noti=new Audio('/sounds/receivemessenge.mp3');
export const playWelcome = () => {


    welcomeAudio.play().catch(err => {
        console.log(err);
    });
};

export const Notimessengercome = () => {


    Noti.play().catch(err => {
        console.log(err);
    });
};