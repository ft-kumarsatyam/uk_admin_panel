import React from 'react';
import { exportToExcel } from '../../../utils/exportToExcel';
import { Button } from 'react-bootstrap';


const DownloadExcelButton = ({data,headers,fileName}) => {
    const handleClick = () => {
        exportToExcel(data,headers,fileName);
    };
    return <Button variant="primary" onClick={handleClick}>Download Excel <i className="fa fa-download"></i></Button>
};
export default DownloadExcelButton;