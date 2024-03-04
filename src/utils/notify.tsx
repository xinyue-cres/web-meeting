import { notification } from 'antd';
export const openNotification = (message, description) => {
    notification.open({
        message,
        description: (
            <ul>
                {description.map(item => <li key={item.userID}>{item.userID}</li>)}
            </ul>
        ),
        onClick: () => {
            console.log('Notification Clicked!');
        },
    });
}