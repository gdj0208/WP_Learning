
import React from "react";
import Notification from "./Notification";

const reservedNotifications = [
    {
        message : "Hello, how are you?"
    },
    {
        message : "I'm under the water."
    },
    {
        message : "Please, help me."
    },
];

var timer;

class NotificationList extends React.Component {
    constructor(Props) {
        super(Props);

        this.state = {
            notifications : [],
        };
    }

    componentDidMount() {
        const {notifications} = this.state;
        timer = setInterval(() => {
            if (notifications.length < reservedNotifications.length) {
                const index = notifications.length;
                notifications.push(reservedNotifications[index]);
                this.setState({notifications : notifications,});
            }
            else {
                clearInterval(timer);
            }
        }, 1000);
    }

    render() {
        return (
            <div>
                { this.state.notifications.map( (notification) =>  {
                    return (<Notification message={notification.message}/>) ;
                })}
            </div>
        ); 
    }
}

export default NotificationList;
