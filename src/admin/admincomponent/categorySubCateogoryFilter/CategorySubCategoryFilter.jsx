import React, { useEffect, useState } from 'react'
import { getAdminCategoryType } from '../../../services/adminApiService/adminCategoryType/AdminCategoryTypeApi';
import { getAdminAllSubCategory } from '../../../services/adminApiService/adminSubCategory/AdminSubCategory';
import { useCategoryFilter } from '../../../context/CategoryFilterContext';
import { Form } from "react-bootstrap";
const CategorySubCategoryFilter = ({typeId, selectedCategory,
  setSelectedCategory,
  selectedSubCategory,
  setSelectedSubCategory}) => {
    const [adminCategoryTypeData, setAdminCategoryTypeData] = useState([]);
    const [subCategorylistData, setSubCategorylistData] = useState([]);
    const [categoryId, setCategoryId] = useState([]);
    const { setSelectedSubCategoryId } = useCategoryFilter();


    const getAdminCategoryTypeListApi = async (typeId) => {
        try {
            const response = await getAdminCategoryType(typeId);
            // console.log("responseCategoryTYpe", response);
            setAdminCategoryTypeData(response?.data);
        } catch (error) {
            console.error("Login error:", error);
        }
    };

    const getAdminSubCategoryListApi = async (categoryId) => {
        try {
            const response = await getAdminAllSubCategory(categoryId);
            setSubCategorylistData(response?.data);
        } catch (error) {
            console.error("Login error:", error);
        }
    };

    const handleAddFormChange = async (e) => {
        const { name, value } = e.target;

        setCategoryId(value);

        if (name === "category_type") {
             setSelectedCategory(value); 
            await getAdminSubCategoryListApi(value);
              setSelectedSubCategory('');
        }

        if (name === "sub_category_type") {
            setSelectedSubCategory(value);
            setSelectedSubCategoryId(value); // set in context
        }
    };
    useEffect(() => {
        getAdminCategoryTypeListApi(typeId);
    }, [typeId]);
    return (
        <>
            <div className="row">
                <div className=" mb-3 col-md-6">
                    <div className="contact-name">
                        <Form.Select
                            defaultValue=""
                            name="category_type"
                            onChange={handleAddFormChange}
                            id="inputState"
                            style={{ width: "160px", padding: "11px" }}
                            // className="form-control"
                             value={selectedCategory}
                        >
                            <option value=""> Category Type</option>
                            {adminCategoryTypeData?.data?.map((item) => (
                                <option key={item?.id} value={item?.id}>
                                    {item?.category_name}
                                </option>
                            ))}
                        </Form.Select>

                    </div>
                </div>
                <div className=" mb-3 col-md-6">
                    <div className="contact-name">
                        <Form.Select
                            defaultValue=""
                            name="sub_category_type"
                            onChange={handleAddFormChange}
                            id="inputState"
                            // className="form-control"
                              style={{ width: "160px", padding: "11px" }}
                            value={selectedSubCategory}
                        >
                            <option value="">Sub Category</option>
                            {subCategorylistData && Array.isArray(subCategorylistData) && subCategorylistData.map((item) => (
                                <option key={item?.id} value={item?.id}>
                                    {item?.category_name_view}
                                </option>
                            ))}

                        </Form.Select>

                    </div>
                </div>

            </div>
        </>
    )
}

export default CategorySubCategoryFilter