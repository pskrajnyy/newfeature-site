import React ,{ Component }from "react";
import { FiCast , FiShoppingBag , FiBox , FiType, FiSmartphone, FiMonitor, FiActivity, FiAirplay, FiAlertCircle, FiAlignCenter, FiAnchor, FiAperture, FiAtSign, FiCloud, FiCode, FiCreditCard, FiImage, FiLayers, FiLayout, FiPenTool, FiPrinter } from "react-icons/fi";

const ServiceList = [
    {
        icon: <FiMonitor />,
        title: 'Strony Internetowe',
        description: 'Tworzymy i projektujemy skuteczne, nowoczesne i responsywne strony internetowe.'
    },
    {
        icon: <FiShoppingBag />,
        title: 'Sklepy Internetowe',
        description: 'Tworzymy przynoszące dochód sklepy internetowe i systemy e-commerce.'
    },
    {
        icon: <FiCode />,
        title: 'Dedykowane aplikacje www',
        description: 'Stworzymy specjalnie dla Ciebie dedykowaną aplikację, dostosowaną do Toich potrzeb.'
    },
    { 
        icon: <FiPenTool />,
        title: 'Projekty graficzne',
        description: 'Projektujemy logo, wizytówki, ulotki i wiele wiele więcej. Podejmiemy się każdego projektu.'
    },
    {
        icon: <FiSmartphone />,
        title: 'Aplikacje mobilne',
        description: 'Razem z nami możesz zaprojektować i wdrożyć w życie aplikację mobilną dla Twoich klientów.'
    },
    { 
        icon: <FiPrinter />,
        title: 'Drukarnia',
        description: 'Wydrukujemy dla Ciebie każdego rodzaju materiały poligraficzne. Wydrukujemy na wszystkim.'
    }
]


class ServiceThree extends Component{
    render(){
        const {column } = this.props;
        const ServiceContent = ServiceList.slice(0 , this.props.item);
        
        return(
            <React.Fragment>
                <div className="row">
                    {ServiceContent.map( (val , i) => (
                        <div className={`${column}`} key={i}>
                            <a href="/service-details">
                                <div className="service service__style--2">
                                    <div className="icon">
                                        {val.icon}
                                    </div>
                                    <div className="content">
                                        <h3 className="title">{val.title}</h3>
                                        <p>{val.description}</p>
                                    </div>
                                </div>
                            </a>
                        </div>
                    ))}
                </div>
            </React.Fragment>
        )
    }
}
export default ServiceThree;
