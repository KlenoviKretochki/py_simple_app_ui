import { observer } from "mobx-react-lite";
import Modal from "components/Modal";
import { FC, useLayoutEffect, useRef, useState } from "react";
import {
    StyledField, StyledSaveButton
} from "components/Calendar/components/CalendarGrid/components/DateCard/components/AddTaskModal/styled";
import { EPriorityLevel } from "components/Calendar/types";
import { times } from "ramda";
import { calendarStore } from "components/Calendar/CalendarStore";
import formatDateToISO_UTC_string from "utils/formatDateToISO_UTC_string";
import api from "api";

interface IProps {
    onClose: () => void;
    date: Date;
}

const AddTaskModal: FC<IProps> = ({ onClose, date }) => {
    const [titleValue, setTitleValue] = useState("");
    const [descriptionValue, setDescriptionValue] = useState("");
    const [priorityValue, setPriorityValue] = useState<EPriorityLevel>();
    const [hourValue, setHourValue] = useState("");
    const [minuteValue, setMinuteValue] = useState("");

    const selectPriorityRef = useRef<HTMLSelectElement>(null);
    const selectHourRef = useRef<HTMLSelectElement>(null);
    const selectMinuteRef = useRef<HTMLSelectElement>(null);

    useLayoutEffect(() => {
        if (selectPriorityRef.current) {
            selectPriorityRef.current.selectedIndex = -1;
        }
        if (selectHourRef.current) {
            selectHourRef.current.selectedIndex = -1;
        }
        if (selectMinuteRef.current) {
            selectMinuteRef.current.selectedIndex = -1;
        }
    }, []);

    const handleSaveClick = async () => {
        if (!titleValue || !hourValue || !minuteValue) {
            alert("Заполните заголовок, часы, минуты");
            return;
        }
        const dateTime = new Date(date);
        dateTime.setHours(parseInt(hourValue));
        dateTime.setMinutes(parseInt(minuteValue));
        const task = await api.addTask({
            title: titleValue,
            description: descriptionValue,
            priorityLevel: priorityValue,
            dateTime: formatDateToISO_UTC_string(dateTime)!
        });
        calendarStore.addTask(task);
        onClose();
    };

    return (
      <Modal onClose={onClose}>
          <StyledField>
              <label>
                  Заголовок
                  <input value={titleValue} onChange={(event) => setTitleValue(event.target.value)}/>
              </label>
          </StyledField>
          <StyledField>
              <label>
                  Описание
                  <textarea value={descriptionValue} onChange={(event) => setDescriptionValue(event.target.value)}/>
              </label>
          </StyledField>
          <StyledField>
              <label>
                  Приоритет
                  <select ref={selectPriorityRef} value={priorityValue} onChange={(event) => setPriorityValue(event.target.value as EPriorityLevel)}>
                      <option value={EPriorityLevel.low}>Низкий</option>
                      <option value={EPriorityLevel.middle}>Средний</option>
                      <option value={EPriorityLevel.high}>Высокий</option>
                  </select>
              </label>
          </StyledField>
          <StyledField $multiHorizontal>
              <label>
                  Часы
              </label>
              <select ref={selectHourRef} value={hourValue} onChange={(event) => setHourValue(event.target.value)}>
                  {times((index) => {
                      return <option value={index + 1} key={index}>{index + 1}</option>
                  }, 24)}
              </select>
              <label>
                  Минуты
              </label>
              <select ref={selectMinuteRef} value={minuteValue} onChange={(event) => setMinuteValue(event.target.value)}>
                  {times((index) => {
                      return <option value={index + 1} key={index}>{index + 1}</option>
                  }, 60)}
              </select>
          </StyledField>
          <div style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
              <StyledSaveButton onClick={handleSaveClick}>
                  Сохранить
              </StyledSaveButton>
          </div>
      </Modal>
    )
};

export default observer(AddTaskModal);