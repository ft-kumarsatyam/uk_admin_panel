import React, { useContext, useEffect } from 'react'
import { LocationContext } from '../../../context/LocationContext'
import { Form } from 'react-bootstrap';

const DistrictFilter = ({className = " "}) => {
    const { districtList, fetchDistricts,selectedDistrictId,setSelectedDistrictId } = useContext(LocationContext);
  const handleChange = (e) => {
    setSelectedDistrictId(e.target.value);
  };
    useEffect(() => {
        fetchDistricts()
    }, [])
    return (
        <>
            <div className="">
                <Form.Select
                    value={selectedDistrictId}
                    onChange={handleChange}
                    className={`me-2 ${className}`}
                    style={{ width: "100%", padding: "11px" }}

                > <option value="0">All District</option>
                    {districtList.map((item) => {
                        return (
                            <>
                           
                            <option key={item.id} value={item.id}>{item?.label}</option>
                            </>
                        )
                    })}
                    
                   
                </Form.Select>
            </div>
        </>
    )
}

export default DistrictFilter
